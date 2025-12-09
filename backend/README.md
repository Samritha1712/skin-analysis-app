# Skin Analysis Backend

FastAPI backend for the AI-powered skin analysis and product recommendation system.

## Quick start

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# create .env
cp .env.example .env

# run migrations (optional for this demo we use SQLAlchemy create_all)
# alembic upgrade head

uvicorn app.main:app --reload
```
