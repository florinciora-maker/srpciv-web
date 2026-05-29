from fastapi import FastAPI, APIRouter, BackgroundTasks
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List
import uuid
from datetime import datetime
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import csv
import io

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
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

# Funcție pentru trimiterea e-mailului de confirmare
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

    # Dacă avem date reale de SMTP, trimitem e-mailul real. Altfel, simulăm trimiterea în consolă.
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
    else:
        logger.info(f"--- MOCK EMAIL ---")
        logger.info(f"To: {res.email}")
        logger.info(f"Subject: {msg['Subject']}")
        logger.info(f"Body:\n{body}")
        logger.info(f"------------------")


@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/rezervari", response_model=Reservation)
async def create_reservation(res: ReservationCreate, background_tasks: BackgroundTasks):
    res_dict = res.dict()
    res_obj = Reservation(**res_dict)
    _ = await db.reservations.insert_one(res_obj.dict())
    
    # Adăugăm task-ul de trimitere e-mail în fundal pentru a nu bloca răspunsul către utilizator
    background_tasks.add_task(send_confirmation_email, res_obj)
    
    return res_obj

@api_router.get("/rezervari", response_model=List[Reservation])
async def get_reservations():
    reservations = await db.reservations.find().sort("created_at", -1).to_list(1000)
    return [Reservation(**r) for r in reservations]

@api_router.get("/admin/rezervari/export")
async def export_reservations_csv():
    reservations = await db.reservations.find().sort("created_at", -1).to_list(10000)
    output = io.StringIO()
    writer = csv.writer(output)
    
    # Header-ul fișierului CSV
    writer.writerow(["ID Rezervare", "Tip Serviciu", "Nume", "Prenume", "CNP", "E-mail", "Data Programarii", "Ora", "Data Crearii Rezervarii"])
    
    # Rândurile cu date
    for r in reservations:
        writer.writerow([
            r.get("id", ""),
            r.get("serviceType", ""),
            r.get("lastName", ""),
            r.get("firstName", ""),
            r.get("cnp", ""),
            r.get("email", ""),
            r.get("date", ""),
            r.get("time", ""),
            r.get("created_at", "")
        ])
        
    output.seek(0)
    return StreamingResponse(
        output, 
        media_type="text/csv", 
        headers={"Content-Disposition": "attachment; filename=raport_programari_srpciv.csv"}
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
