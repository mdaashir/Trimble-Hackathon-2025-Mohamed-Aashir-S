import enum
from datetime import datetime, timezone

from sqlalchemy import Column, String, Enum, Integer, DateTime, Boolean

from app.db.config import Base


class UserRole(str, enum.Enum):
    ADMIN = "admin"
    COORDINATOR = "coordinator"
    FIELD_OFFICER = "field_officer"
    GUEST = "guest"


class User(Base):
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    full_name = Column(String)
    hashed_password = Column(String, nullable=False)
    role = Column(Enum(UserRole), nullable=False, default=UserRole.GUEST)
    is_active = Column(Boolean(), default=True)
    phone_number = Column(String)
    department = Column(String)
    emergency_contact_name = Column(String, default="")
    emergency_contact_phone = Column(String, default="")
    created_at = Column(DateTime, default=datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=datetime.now(timezone.utc), onupdate=datetime.now(timezone.utc))
