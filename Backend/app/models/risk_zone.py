import enum
from datetime import datetime, timezone

from geoalchemy2 import Geometry
from sqlalchemy import Column, String, Float, DateTime, Enum, Integer

from app.db.config import Base


class RiskLevel(str, enum.Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    SEVERE = "severe"


class RiskZone(Base):
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(String)
    geometry = Column(Geometry('POLYGON'), nullable=False)
    risk_level = Column(Enum(RiskLevel), nullable=False)
    population_affected = Column(Float)
    current_water_level = Column(Float)
    rainfall_last_24h = Column(Float)
    soil_saturation = Column(Float)
    data_source = Column(String)
    last_assessment = Column(DateTime)
    notes = Column(String)
    created_at = Column(DateTime, default=datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=datetime.now(timezone.utc), onupdate=datetime.now(timezone.utc))
