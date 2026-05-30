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

class NewsCreate(BaseModel):
    title: str
    date: str
    summary: str
    content: str

class NewsItem(NewsCreate):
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
    date: Optional[str] = Query(None, description="Filtrare dupa data"),
    service: Optional[str] = Query(None, description="Filtrare dupa serviciu")
):
    query = {}
    if date:
        query["date"] = date
    if service and service != "Toate serviciile":
        query["serviceType"] = service
    reservations = await db.reservations.find(query).sort("time", 1).to_list(1000)
    return [Reservation(**r) for r in reservations]

@api_router.get("/noutati", response_model=List[NewsItem])
async def get_news():
    news = await db.news.find().sort("date", -1).to_list(1000)
    return [NewsItem(**n) for n in news]

@api_router.post("/noutati", response_model=NewsItem)
async def create_news(news_data: NewsCreate):
    news_obj = NewsItem(**news_data.dict())
    await db.news.insert_one(news_obj.dict())
    return news_obj

@api_router.delete("/noutati/{news_id}")
async def delete_news(news_id: str):
    await db.news.delete_one({"id": news_id})
    return {"status": "deleted"}

@api_router.get("/admin/rezervari/export")
async def export_reservations_excel(
    date: Optional[str] = Query(None),
    service: Optional[str] = Query(None)
):
    query = {}
    if date:
        query["date"] = date
    if service and service != "Toate serviciile":
        query["serviceType"] = service
        
    reservations = await db.reservations.find(query).sort("time", 1).to_list(10000)
    data_list = []
    for r in reservations:
        created_at_val = r.get("created_at")
        created_str = created_at_val.strftime("%Y-%m-%d %H:%M:%S") if isinstance(created_at_val, datetime) else str(created_at_val or "")
        data_list.append({
            "ID Rezervare": r.get("id", ""),
            "Tip Serviciu": r.get("serviceType", ""),
            "Nume": r.get("lastName", ""),
            "Prenume": r.get("firstName", ""),
            "CNP": str(r.get("cnp", "")),
            "E-mail": r.get("email", ""),
            "Data Programarii": r.get("date", ""),
            "Ora": r.get("time", ""),
            "Data Crearii Rezervarii": created_str
        })
        
    df = pd.DataFrame(data_list)
    if df.empty:
        df = pd.DataFrame(columns=["ID Rezervare", "Tip Serviciu", "Nume", "Prenume", "CNP", "E-mail", "Data Programarii", "Ora", "Data Crearii Rezervarii"])
    
    output = io.BytesIO()
    with pd.ExcelWriter(output, engine='openpyxl') as writer:
        df.to_excel(writer, index=False, sheet_name='Programari')
        worksheet = writer.sheets['Programari']
        for idx, col in enumerate(df.columns):
            series = df[col]
            max_len = max(series.astype(str).map(len).max(), len(str(col))) + 2
            worksheet.column_dimensions[chr(65 + idx)].width = min(max_len, 50)
            
    output.seek(0)
    filename = "raport_programari" + (f"_{date}" if date else "") + (f"_filtrat" if service and service != "Toate serviciile" else "") + ".xlsx"
    return StreamingResponse(
        output, 
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", 
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )

app.include_router(api_router)
app.add_middleware(CORSMiddleware, allow_credentials=True, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def seed_news():
    count = await db.news.count_documents({})
    if count == 0:
        initial_news = [
            NewsItem(
                title="Reprogramare candidați la proba practică",
                date="2020-05-28",
                summary="Reprogramare candidați la proba practică în vederea obținerii permisului de conducere.",
                content="Având în vedere deciziile luate la nivel național privind prevenirea răspândirii COVID-19, toți candidații programați la proba practică în perioada suspendării activității vor fi reprogramați automat. Vă rugăm să consultați listele afișate la sediul nostru sau pe pagina web a instituției pentru a afla noua dată alocată."
            ),
            NewsItem(
                title="Protocol de cooperare privind schimbul de informații",
                date="2018-03-06",
                summary="Obiectul protocolului îl reprezintă cooperarea între instituții publice, prin realizarea schimbului de informații.",
                content="Obiectul protocolului îl reprezintă cooperarea între instituții publice, prin realizarea schimbului de informații prin mijloace electronice interoperabile sau alte canale de comunicare, în scopul corectei înregistrări în evidențele fiscale locale și ale Direcției Regim Permise de Conducere și Înmatriculare a Vehiculelor a mijloacelor de transport înmatriculate sau supuse înmatriculării în România.\n\nAvând în vedere Ordinul comun al Ministerului Dezvoltării Regionale și Administrației Publice nr. 1069/28 iulie 2016, publicăm protocolul de colaborare în domeniul schimbului de informații. Consultarea se poate efectua prin intermediul aplicației web 'Dispecer 3'."
            ),
            NewsItem(
                title="Programare on line pe toate liniile de muncă",
                date="2017-08-16",
                summary="Începând cu data de 16.08.2017, Serviciul instituie sistemul de programare on line pe toate liniile de muncă.",
                content="Serviciul Public Comunitar Regim Permise de Conducere și Înmatriculare a Vehiculelor Gorj instituie sistemul de programare on line pe toate liniile de muncă, după cum urmează:\n- înmatriculări definitive;\n- înmatriculări provizorii;\n- preschimbarea permisului de conducere românesc sau străin cu similar românesc;\n- examinarea la proba teoretică în vederea obținerii permisului de conducere.\n\nRezervările se pot efectua zilnic, la adresa de internet aferentă serviciului."
            ),
            NewsItem(
                title="Modalități de plată multiple",
                date="2016-01-20",
                summary="Plata tarifelor se poate face prin internet banking, virament, mandat poștal, automate selfpay, ghiseul.ro sau numerar.",
                content="Plata tarifelor aferente confecționării și valorificării plăcilor cu numere de înmatriculare, atribuirii unui număr preferențial, păstrării combinației, contravaloarea certificatelor de înmatriculare, autorizațiilor provizorii și a permiselor de conducere se poate face prin mai multe modalități:\n\n- Plata prin virament bancar\n- Plata prin mandat poștal (la orice Oficiu Poștal)\n- Plata în numerar la casieriile Trezoreriei Statului\n- Plata în numerar la ghișeele serviciilor publice comunitare\n- Plata prin internet banking\n- Online prin ghișeul.ro"
            )
        ]
        await db.news.insert_many([n.dict() for n in initial_news])

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
