from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from app.ai_service import EngineerAIService

app = FastAPI(title='EngineerAI Copilot API', version='1.0.0')
service = EngineerAIService()

app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    reply: str

@app.get('/api/health')
def health():
    return {'status': 'ok', 'service': 'EngineerAI Copilot'}

@app.post('/api/chat', response_model=ChatResponse)
def chat(payload: ChatRequest):
    reply = service.generate_reply(payload.message)
    return ChatResponse(reply=reply)

@app.post('/api/upload')
def upload(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(status_code=400, detail='No file selected')
    content = file.file.read()
    save_path = os.path.join('/tmp', file.filename)
    with open(save_path, 'wb') as handle:
        handle.write(content)
    result = service.ingest_document(file.filename, content)
    return {'filename': file.filename, 'saved_to': save_path, 'analysis': result}

@app.get('/api/modules')
def modules():
    return {
        'capabilities': [
            'Document Q&A',
            'Technical report generation',
            'Code explanation and debugging',
            'CSV analytics and trend insights',
            'Autonomous workflow automation',
            'Personalized learning recommendations'
        ]
    }

@app.get('/api/workflows')
def workflows():
    return {'plans': service.build_workflow_plan('engineering delivery')}

@app.get('/api/learning')
def learning():
    return {'recommendations': service.build_learning_recommendations('AI engineering')}

@app.get('/api/analytics')
def analytics():
    return {'summary': service.build_analytics_summary('sample.csv')}
