# Flood Risk Management System - Backend

## Overview
This is the backend service for an Flood Risk Management System, A Web Application designed for district government emergency response coordination. The system focuses on flood risk assessment and response planning, featuring GIS capabilities for spatial analysis and visualization.

## Features
- JWT-based Authentication & Role-based Authorization
- Real-time Emergency Alerts
- GIS Integration for Spatial Analysis
- Incident Report Management
- Resource Assignment System
- Data Processing for Rainfall and River Levels
- Dashboard Analytics

## Tech Stack
- FastAPI - Modern, fast web framework for building APIs
- PostgreSQL with PostGIS - Spatial database for GIS functionality
- SQLAlchemy - SQL toolkit and ORM
- Alembic - Database migrations
- PyJWT - JWT token handling
- Pydantic - Data validation
- GeoAlchemy2 - Spatial data handling

## Prerequisites
- Python 3.13+
- PostgreSQL with PostGIS extension
- UV (Python package manager)

## Setup Instructions

1. Clone the repository:
```bash
git clone https://github.com/mdaashir/Trimble-Hackathon-2025-Mohamed-Aashir-S.git FRMS
cd FRMS/Backend
```

2. Install dependencies using UV or using PIP:
```bash
uv sync
pip install -r requirements.txt
```


3. Set up environment variables:
Copy a `.env.sample` file as `.env` in the root directory with your credentials

4. Initialize the database:
```bash
uv run alembic upgrade head
alembic upgrade head
```

5. Run the development server:
```bash
uv run run.py
python run.py
```

The API will be available at `http://localhost:8000`

## API Documentation

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token

### Risk Zones
- `GET /api/risk-zones` - Get flood zone GeoJSON data
- `POST /api/risk-zones` - Create new risk zone (Admin only)

### Incident Reports
- `POST /api/reports` - Create new incident report
- `GET /api/reports` - List all reports
- `GET /api/reports/{id}` - Get specific report

### Alerts
- `GET /api/alerts` - Get live alerts
- `POST /api/alerts` - Create new alert (Admin only)

### Resource Management
- `POST /api/responders/assign` - Assign responder to location
- `GET /api/responders` - List all responders
- `GET /api/responders/{id}` - Get specific responder

### Data Management
- `POST /api/data/upload` - Upload rainfall/river-level data
- `GET /api/dashboard` - Get dashboard statistics

## Project Structure
```
Backend/
├── app/
|   ├── alembic/
│   ├── api/
│   │   ├── endpoints*/
│   │   ├── dependencies.py
│   │   └── router.py
│   ├── core/
│   │   ├── config.py
│   │   └── security.py
│   ├── db/
│   │   └── config.py
│   ├── models/
│   ├── schemas/
│   ├── services/
│   └── main.py
└── run.py
```

## Error Handling
The API uses standard HTTP status codes and returns detailed error messages in JSON format:
```json
{
    "detail": "Error message",
    "code": "ERROR_CODE",
    "timestamp": "2024-03-15T12:00:00Z"
}
```

## License
This project is licensed under the MIT License - see the LICENSE file for details.
