from sqlalchemy.orm import Session
from ..models.product import Product
from ..data_loader import load_initial_products

def init_products(db: Session):
    if db.query(Product).count() == 0:
        products = load_initial_products()
        for p in products:
            product = Product(**p)
            db.add(product)
        db.commit()

def get_all(db: Session):
    return db.query(Product).all()

def get_for_skin_type(db: Session, skin_type: str):
    q = db.query(Product).filter(
        (Product.skin_type == skin_type) | (Product.skin_type == "all")
    )
    return q.all()
