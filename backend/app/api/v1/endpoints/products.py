from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ....schemas.product import ProductOut
from ....services.product_service import get_all_products, get_recommendations_for_skin_type
from ...v1.deps import get_db
from typing import List

router = APIRouter()

@router.get("/", response_model=List[ProductOut])
def list_products(db: Session = Depends(get_db)):
    return get_all_products(db)

@router.get("/recommendations", response_model=List[ProductOut])
def recommend(skin_type: str, db: Session = Depends(get_db)):
    return get_recommendations_for_skin_type(db, skin_type)
