from sqlalchemy.orm import Session
from ..crud.user import create_user as crud_create_user, authenticate
from ..schemas.user import UserCreate
from ..core.database import SessionLocal
from ..models.user import User
from ..core.security import get_password_hash

def authenticate_user(db: Session, username: str, password: str):
    return authenticate(db, username, password)

def create_user(db: Session, user_in: UserCreate) -> User:
    try:
        return crud_create_user(db, user_in)
    except ValueError as e:
        from fastapi import HTTPException
        raise HTTPException(status_code=400, detail=str(e))

def ensure_demo_user():
    db = SessionLocal()
    try:
        from ..crud.user import get_user_by_username
        user = get_user_by_username(db, "testuser")
        if not user:
            demo = User(
                username="testuser",
                email="demo@example.com",
                hashed_password=get_password_hash("password123"),
            )
            db.add(demo)
            db.commit()
    finally:
        db.close()
