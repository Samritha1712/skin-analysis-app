from sqlalchemy.orm import Session
from ..models.analysis import Analysis
from ..schemas.analysis import AnalysisBase

def create_analysis(
    db: Session,
    user_id: int,
    image_path: str | None,
    data: AnalysisBase,
) -> Analysis:
    analysis = Analysis(
        user_id=user_id,
        image_path=image_path,
        skin_type=data.skin_type,
        oily_score=data.oily_score,
        dry_score=data.dry_score,
        combination_score=data.combination_score,
        normal_score=data.normal_score,
        sensitive_score=data.sensitive_score,
    )
    db.add(analysis)
    db.commit()
    db.refresh(analysis)
    return analysis

def get_analyses_for_user(db: Session, user_id: int):
    return db.query(Analysis).filter(Analysis.user_id == user_id).order_by(Analysis.created_at.desc()).all()
