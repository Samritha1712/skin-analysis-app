from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from ....schemas.user import UserCreate, UserOut, Token
from ....services.auth_service import authenticate_user, create_user
from ....core.security import create_access_token
from ...v1.deps import get_db

router = APIRouter()

@router.post("/register", response_model=UserOut)
def register(user_in: UserCreate, db: Session = Depends(get_db)):
    user = create_user(db, user_in)
    return user

@router.post("/login", response_model=Token)
def login(form_data: UserCreate, db: Session = Depends(get_db)):
    user = authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect username or password")
    access_token = create_access_token(subject=user.username)
    return Token(access_token=access_token, token_type="bearer")
