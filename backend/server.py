from fastapi import FastAPI, APIRouter, BackgroundTasks, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import csv
import io
import pandas as pd

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

class ReservationCreate(BaseModel):
    serviceType: str
    lastName: str
    firstName: str
    cnp: str
    email: str
    date: str
    time: str

class Reservation(ReservationCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)

def send_confirmation_email(res: Reservation):
    smtp_server = os.environ.get("SMTP_SERVER")
    smtp_port = os.environ.get("SMTP_PORT", 587)
    smtp_user = os.environ.get("SMTP_USER")
    smtp_pass = os.environ.get("SMTP_PASS")

    msg = MIMEMultipart()
    msg['From'] = smtp_user if smtp_user else "no-reply@srpcivgorj.ro"
    msg['To'] = res.email
    msg['Subject'] = "Confirmare Programare - SRPCIV Gorj"

    body = f"""Bună ziua {res.firstName} {res.lastName},

Vă confirmăm că programarea dumneavoastră a fost înregistrată cu succes în sistemul nostru.

Detalii programare:
- Serviciu solicitat: {res.serviceType}
- Data: {res.date}
- Ora: {res.time}
- CNP: {res.cnp}

Vă rugăm să vă prezentați la ghișeu exact la ora stabilită, având asupra dumneavoastră actul de identitate și dosarul complet cu documentele necesare.
Programul exclude sărbătorile legale și ultima zi de vineri din lună (rezervată pregătirii profesionale).

O zi excelentă,
Echipa SRPCIV Gorj"""

    msg.attach(MIMEText(body, 'plain', 'utf-8'))

    if smtp_server and smtp_user and smtp_pass:
        try:
            if int(smtp_port) == 465:
                server = smtplib.SMTP_SSL(smtp_server, int(smtp_port))
            else:
                server = smtplib.SMTP(smtp_server, int(smtp_port))
                server.starttls()
            server.login(smtp_user, smtp_pass)
            server.send_message(msg)
            server.quit()
            logger.info(f"Email sent successfully to {res.email}")
        except Exception as e:
            logger.error(f"Failed to send email to {res.email}: {e}")

@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/rezervari", response_model=Reservation)
async def create_reservation(res: ReservationCreate, background_tasks: BackgroundTasks):
    res_dict = res.dict()
    res_obj = Reservation(**res_dict)
    _ = await db.reservations.insert_one(res_obj.dict())
    
    background_tasks.add_task(send_confirmation_email, res_obj)
    return res_obj

@api_router.get("/rezervari", response_model=List[Reservation])
async def get_reservations(
    date: Optional[str] = Query(None, description="Filtrare dupa data programarii (YYYY-MM-DD)"),
    service: Optional[str] = Query(None, description="Filtrare dupa tipul serviciului")
):
    query = {}
    if date:
        query["date"] = date
    if service and service != "Toate serviciile":
        query["serviceType"] = service
        
    reservations = await db.reservations.find(query).sort("time", 1).to_list(1000)
    return [Reservation(**r) for r in reservations]

@api_router.get("/admin/rezervari/export")
async def export_reservations_csv(
    date: Optional[str] = Query(None, description="Filtrare dupa data programarii (YYYY-MM-DD)"),
    service: Optional[str] = Query(None, description="Filtrare dupa tipul serviciului")
):
    query = {}
    if date:
        query["date"] = date
    if service and service != "Toate serviciile":
        query["serviceType"] = service
        
    reservations = await db.reservations.find(query).sort("time", 1).to_list(10000)
    
    # Pregatim datele pentru pandas DataFrame
    data_list = []
    for r in reservations:
        created_at_val = r.get("created_at")
        if isinstance(created_at_val, datetime):
            created_str = created_at_val.strftime("%Y-%m-%d %H:%M:%S")
        else:
            created_str = str(created_at_val) if created_at_val else ""
            
        data_list.append({
            "ID Rezervare": r.get("id", ""),
            "Tip Serviciu": r.get("serviceType", ""),
            "Nume": r.get("lastName", ""),
            "Prenume": r.get("firstName", ""),
            "CNP": str(r.get("cnp", "")), # Fortam string pentru a mentine formatul
            "E-mail": r.get("email", ""),
            "Data Programarii": r.get("date", ""),
            "Ora": r.get("time", ""),
            "Data Crearii Rezervarii": created_str
        })
        
    # Cream DataFrame-ul
    df = pd.DataFrame(data_list)
    
    # Daca lista e goala, cream un DF gol cu coloanele corecte
    if df.empty:
        df = pd.DataFrame(columns=["ID Rezervare", "Tip Serviciu", "Nume", "Prenume", "CNP", "E-mail", "Data Programarii", "Ora", "Data Crearii Rezervarii"])
    
    output = io.BytesIO()
    
    # Folosim ExcelWriter (openpyxl) pentru a genera fisier .xlsx nativ
    with pd.ExcelWriter(output, engine='openpyxl') as writer:
        df.to_excel(writer, index=False, sheet_name='Programari')
        
        # Ajustam latimea coloanelor automat pentru o citire usoara
        worksheet = writer.sheets['Programari']
        for idx, col in enumerate(df.columns):
            series = df[col]
            max_len = max(
                series.astype(str).map(len).max(),
                len(str(col))
            ) + 2
            # Setam o latime maxima rezonabila
            max_len = min(max_len, 50)
            worksheet.column_dimensions[chr(65 + idx)].width = max_len
            
    output.seek(0)
    
    filename_parts = ["raport_programari"]
    if date:
        filename_parts.append(date)
    if service and service != "Toate serviciile":
        filename_parts.append("filtrat")
        
    filename = "_".join(filename_parts) + ".xlsx"
    
    return StreamingResponse(
        output, 
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", 
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
