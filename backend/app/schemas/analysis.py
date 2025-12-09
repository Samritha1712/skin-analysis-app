from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional
from .product import ProductOut

class AnalysisBase(BaseModel):
    skin_type: str
    oily_score: float
    dry_score: float
    combination_score: float
    normal_score: float
    sensitive_score: float

class AnalysisResult(AnalysisBase):
    id: int
    created_at: datetime
    recommended_products: List[ProductOut] = []

    class Config:
        from_attributes = True

class AnalysisHistoryItem(AnalysisBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
