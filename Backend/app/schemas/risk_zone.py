from datetime import datetime
from typing import Optional, Dict, Any

from pydantic import BaseModel

from app.models.risk_zone import RiskLevel


class GeoJSONPolygon(BaseModel):
    type: str = "Polygon"
    coordinates: list[list[list[float]]]


class RiskZoneBase(BaseModel):
    name: str
    description: Optional[str] = None
    risk_level: RiskLevel
    population_affected: Optional[float] = None
    current_water_level: Optional[float] = None
    rainfall_last_24h: Optional[float] = None
    soil_saturation: Optional[float] = None
    data_source: Optional[str] = None
    notes: Optional[str] = None


class RiskZoneCreate(RiskZoneBase):
    geometry: GeoJSONPolygon


class RiskZoneUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    risk_level: Optional[RiskLevel] = None
    population_affected: Optional[float] = None
    current_water_level: Optional[float] = None
    rainfall_last_24h: Optional[float] = None
    soil_saturation: Optional[float] = None
    data_source: Optional[str] = None
    notes: Optional[str] = None
    geometry: Optional[GeoJSONPolygon] = None


class RiskZoneInDBBase(RiskZoneBase):
    id: int
    created_at: datetime
    updated_at: datetime
    last_assessment: Optional[datetime] = None

    class Config:
        from_attributes = True


class RiskZone(RiskZoneInDBBase):
    geometry: Dict[str, Any]  # GeoJSON representation


class RiskZoneInDB(RiskZoneInDBBase):
    pass
