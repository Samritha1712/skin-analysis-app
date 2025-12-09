from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from ..core.database import Base

class Analysis(Base):
    __tablename__ = "analyses"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    image_path = Column(String(255), nullable=True)
    skin_type = Column(String(50), nullable=False)
    oily_score = Column(Float, nullable=False)
    dry_score = Column(Float, nullable=False)
    combination_score = Column(Float, nullable=False)
    normal_score = Column(Float, nullable=False)
    sensitive_score = Column(Float, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User")
