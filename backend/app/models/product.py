from sqlalchemy import Column, Integer, String, Float
from ..core.database import Base

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    brand = Column(String(255), nullable=False)
    skin_type = Column(String(50), nullable=False)  # oily, dry, combination, normal, sensitive, all
    category = Column(String(100), nullable=False)
    description = Column(String(500), nullable=True)
    amazon_url = Column(String(500), nullable=True)
    nykaa_url = Column(String(500), nullable=True)
    price = Column(Float, nullable=True)
