# Skin Analysis Full Stack App

This repository contains a minimal but production-ready template for an AI-powered skin analysis and product recommendation system.

## Stack

- **Backend**: FastAPI, JWT auth, SQLite, mock CNN, OpenCV face validation
- **Frontend**: React, TypeScript, TailwindCSS, react-webcam, Chart.js radar charts
- **Docker**: Dockerfiles for backend & frontend, docker-compose for local dev

## Demo credentials

- **Username**: `testuser`
- **Password**: `password123`

## Getting started

1. Backend:

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

2. Frontend:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Then open http://localhost:5173 and log in with the demo credentials.
