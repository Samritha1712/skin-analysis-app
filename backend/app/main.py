from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.config import settings
from .api.v1.api import api_router
from .core.database import Base, engine
from .models import user as user_model
from .models import product as product_model
from .models import analysis as analysis_model
from .services.auth_service import ensure_demo_user

Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.PROJECT_NAME)

origins = [origin.strip() for origin in settings.BACKEND_CORS_ORIGINS.split(",") if origin.strip()]
if origins:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

# NEW — add base route
@app.get("/")
def root():
    return {"message": "Backend is running"}

# NEW — add health route
@app.get("/health")
def health():
    return {"status": "ok"}

# API routes
app.include_router(api_router, prefix="/api/v1")

@app.on_event("startup")
def startup_event():
    ensure_demo_user()


