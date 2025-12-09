from sqlalchemy.orm import Session
from fastapi import UploadFile
from ..ml.face_detection import detect_face
from ..ml.inference import run_inference
from ..schemas.analysis import AnalysisBase, AnalysisResult
from ..crud.analysis import create_analysis
from ..services.image_service import save_upload_file
from ..models.user import User

async def analyze_image(db: Session, user: User, file: UploadFile) -> AnalysisResult:
    contents = await file.read()
    if not detect_face(contents):
        from fastapi import HTTPException
        raise HTTPException(status_code=400, detail="No face detected in image")

    skin_type, scores = run_inference(contents)
    base = AnalysisBase(
        skin_type=skin_type,
        oily_score=scores["oily"],
        dry_score=scores["dry"],
        combination_score=scores["combination"],
        normal_score=scores["normal"],
        sensitive_score=scores["sensitive"],
    )
    image_path = save_upload_file(file.filename, contents)
    analysis = create_analysis(db, user.id, image_path, base)
    return AnalysisResult(
        id=analysis.id,
        created_at=analysis.created_at,
        **base.model_dump(),
        recommended_products=[],
    )
