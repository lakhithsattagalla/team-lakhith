# EngineerAI Copilot

A modern full-stack AI engineering assistant built with React, Tailwind CSS, FastAPI, and LangChain-style retrieval workflows.

## Features
- AI employee copilot experience
- RAG-powered document Q&A
- Upload support for PDFs, DOCX, PPT, and CSV files
- Technical content generation for reports, resumes, emails, and meeting minutes
- Coding copilot for Python, Java, C++, SQL, and JavaScript
- CSV analytics and trend summaries
- Autonomous workflow automation and personalized learning recommendations
- Clean dashboard UI, secure auth patterns, and Docker deployment support

## Run locally

### Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Docker
```bash
docker compose up --build
```
