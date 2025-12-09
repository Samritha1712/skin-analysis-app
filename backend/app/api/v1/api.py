from fastapi import APIRouter
from .endpoints import auth, skin_analysis, products

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(skin_analysis.router, prefix="/analysis", tags=["analysis"])
api_router.include_router(products.router, prefix="/products", tags=["products"])
