from fastapi import APIRouter

from app.api.auth.router import auth_router
from app.api.risk_zones.router import risk_router

api_router = APIRouter()

api_router.include_router(auth_router, prefix="/auth", tags=["authentication"])
api_router.include_router(risk_router, prefix="/risk-zones", tags=["risk-zones"])
