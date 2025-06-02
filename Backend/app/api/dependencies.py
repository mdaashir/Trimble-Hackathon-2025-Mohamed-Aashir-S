from typing import Annotated
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.security import decode_token
from app.db.config import get_db
from app.models.user import User, UserRole

db_dependency = Annotated[Session, Depends(get_db)]

oauth2_bearer = OAuth2PasswordBearer(tokenUrl=f"{settings.PREFIX}/auth/login")
oauth2_bearer_dependency = Annotated[str, Depends(oauth2_bearer)]


async def get_current_user(
        db: db_dependency,
        token: oauth2_bearer_dependency
) -> User:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = decode_token(token)
        if payload is None:
            raise credentials_exception
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception

    user = db.query(User).filter(User.id == user_id).first()
    if user is None:
        raise credentials_exception
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Inactive user"
        )
    return user


user_dependency = Annotated[User, Depends(get_current_user)]


def get_current_active_user(
        current_user: user_dependency
) -> User:
    if not current_user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Inactive user"
        )
    return current_user


def check_user_role(required_roles: list[UserRole]):
    async def role_checker(current_user: user_dependency) -> User:
        if current_user.role not in required_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"User role {current_user.role} not authorized for this operation"
            )
        return current_user

    return role_checker


# Convenience dependencies for common role checks
get_current_admin = check_user_role([UserRole.ADMIN])
get_current_coordinator = check_user_role([UserRole.ADMIN, UserRole.COORDINATOR])
get_current_field_officer = check_user_role([UserRole.ADMIN, UserRole.COORDINATOR, UserRole.FIELD_OFFICER])
