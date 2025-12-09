from pydantic import BaseModel

class ProductBase(BaseModel):
    name: str
    brand: str
    skin_type: str
    category: str
    description: str | None = None
    amazon_url: str | None = None
    nykaa_url: str | None = None
    price: float | None = None

class ProductOut(ProductBase):
    id: int

    class Config:
        from_attributes = True
