# API Contracts pentru SRPCIV Gorj

## 1. Rezervări (Reservations)

### Creare Rezervare
- **Endpoint**: `POST /api/rezervari`
- **Descriere**: Creează o nouă rezervare pentru un serviciu auto (înmatriculări, permise etc.).
- **Request Body (JSON)**:
  ```json
  {
    "serviceType": "Înmatriculare / Transcriere auto",
    "lastName": "Popescu",
    "firstName": "Ion",
    "cnp": "1234567890123",
    "email": "ion@exemplu.ro",
    "date": "2026-06-15",
    "time": "09:30"
  }
  ```
- **Response (JSON)**:
  ```json
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "serviceType": "Înmatriculare / Transcriere auto",
    "lastName": "Popescu",
    "firstName": "Ion",
    "cnp": "1234567890123",
    "email": "ion@exemplu.ro",
    "date": "2026-06-15",
    "time": "09:30",
    "created_at": "2026-05-29T12:00:00Z"
  }
  ```

### Preluare Rezervări (Pentru viitorul Admin Panel)
- **Endpoint**: `GET /api/rezervari`
- **Descriere**: Returnează o listă cu toate rezervările efectuate.
