from typing import Any, List

from fastapi import APIRouter, HTTPException, status
from geoalchemy2.shape import from_shape
from shapely.geometry import shape

from app.api.dependencies import db_dependency
from app.models.risk_zone import RiskZone as RiskZoneModel
from app.schemas.risk_zone import RiskZone, RiskZoneCreate, RiskZoneUpdate

risk_router = APIRouter()


@risk_router.get("/", response_model=List[RiskZone], status_code=status.HTTP_200_OK)
async def get_risk_zones(
        db: db_dependency,
        skip: int = 0,
        limit: int = 100
) -> Any:
    """
    Retrieve risk zones.
    """
    risk_zones = db.query(RiskZoneModel).offset(skip).limit(limit).all()
    return risk_zones


@risk_router.post("/", response_model=RiskZone, status_code=status.HTTP_201_CREATED)
async def create_risk_zone(
        *,
        db: db_dependency,
        risk_zone_in: RiskZoneCreate
) -> Any:
    """
    Create new risk zone.
    """
    # Convert GeoJSON to WKB
    geom = shape(risk_zone_in.geometry.model_dump())
    db_obj = RiskZoneModel(
        geometry=from_shape(geom),
        **risk_zone_in.model_dump(exclude={'geometry'})
    )
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj


@risk_router.put("/{risk_zone_id}", response_model=RiskZone, status_code=status.HTTP_200_OK)
async def update_risk_zone(
        *,
        db: db_dependency,
        risk_zone_id: str,
        risk_zone_in: RiskZoneUpdate
) -> Any:
    """
    Update a risk zone.
    """
    risk_zone = db.query(RiskZoneModel).filter(RiskZoneModel.id == risk_zone_id).first()
    if not risk_zone:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Risk zone not found"
        )

    update_data = risk_zone_in.model_dump(exclude_unset=True)
    if "geometry" in update_data:
        geom = shape(update_data["geometry"].dict())
        update_data["geometry"] = from_shape(geom)

    for field, value in update_data.items():
        setattr(risk_zone, field, value)

    db.add(risk_zone)
    db.commit()
    db.refresh(risk_zone)
    return risk_zone


@risk_router.get("/{risk_zone_id}", response_model=RiskZone, status_code=status.HTTP_200_OK)
async def get_risk_zone(
        *,
        db: db_dependency,
        risk_zone_id: str
) -> Any:
    """
    Get risk zone by ID.
    """
    risk_zone = db.query(RiskZoneModel).filter(RiskZoneModel.id == risk_zone_id).first()
    if not risk_zone:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Risk zone not found"
        )
    return risk_zone


@risk_router.delete("/{risk_zone_id}", status_code=status.HTTP_200_OK)
async def delete_risk_zone(
        *,
        db: db_dependency,
        risk_zone_id: str
) -> Any:
    """
    Delete a risk zone.
    """
    risk_zone = db.query(RiskZoneModel).filter(RiskZoneModel.id == risk_zone_id).first()
    if not risk_zone:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Risk zone not found"
        )
    db.delete(risk_zone)
    db.commit()
    return {"status": "success"}
