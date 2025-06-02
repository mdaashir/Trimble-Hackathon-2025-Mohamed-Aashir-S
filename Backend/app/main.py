from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.router import api_router
from app.core.config import settings
from app.db.config import engine, Base

app = FastAPI(
    title="Flood Risk Management System",
    description="Flood Risk Management System Backend for Flood Risk Assessment and Response Planning",
    version="1.0.0",
)

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[str(origin) for origin in settings.BACKEND_CORS_ORIGINS],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix=settings.PREFIX)


@app.get("/")
async def root() -> JSONResponse:
    """Root endpoint."""
    return JSONResponse(
        content={
            "message": "Welcome to the Flood Risk Management System API",
            "version": "1.0.0",
            "docs_url": "/docs",
            "redoc_url": "/redoc",
        }
    )
