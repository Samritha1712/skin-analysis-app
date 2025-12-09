from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
from ....schemas.analysis import AnalysisResult, AnalysisHistoryItem
from ....services.analysis_service import analyze_image
from ....services.product_service import get_recommendations_for_skin_type
from ...v1.deps import get_db, get_current_user
from ....models.user import User
from typing import List

router = APIRouter()

@router.post("/upload-image", response_model=AnalysisResult)
async def upload_image(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if file.content_type is None or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Invalid image file")
    result = await analyze_image(db, current_user, file)
    products = get_recommendations_for_skin_type(db, result.skin_type)
    result.recommended_products = products
    return result

@router.get("/history", response_model=list[AnalysisHistoryItem])
def history(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    from ....crud.analysis import get_analyses_for_user
    analyses = get_analyses_for_user(db, current_user.id)
    return analyses
