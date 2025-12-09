from sqlalchemy.orm import Session
from ..crud.product import get_all, get_for_skin_type, init_products

def get_all_products(db: Session):
    init_products(db)
    return get_all(db)

def get_recommendations_for_skin_type(db: Session, skin_type: str):
    init_products(db)
    return get_for_skin_type(db, skin_type)
