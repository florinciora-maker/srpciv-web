FROM python:3.11-slim
WORKDIR /app

# Copiem doar cerintele intai pentru a folosi cache-ul Docker
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copiem restul codului
COPY . .

# Expunem portul intern
EXPOSE 8001

# Pornim serverul
CMD ["uvicorn", "server:app", "--host", "0.0.0.0", "--port", "8001"]
