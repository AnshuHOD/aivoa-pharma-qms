from fastapi import FastAPI, UploadFile, File, Form, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
import uuid
import datetime

try:
    from backend.database import engine, Base, get_db
    from backend.models import Complaint
    from backend.schemas import (
        ComplaintExtractionSchema,
        AIAnalysisResult,
        ComplaintCreateSchema,
        ComplaintResponseSchema,
        ChatRequestSchema
    )
    from backend.parsers import extract_text_from_file
    from backend.langgraph_agent import run_langgraph_pipeline, run_copilot_chat
except ImportError:
    from database import engine, Base, get_db
    from models import Complaint
    from schemas import (
        ComplaintExtractionSchema,
        AIAnalysisResult,
        ComplaintCreateSchema,
        ComplaintResponseSchema,
        ChatRequestSchema
    )
    from parsers import extract_text_from_file
    from langgraph_agent import run_langgraph_pipeline, run_copilot_chat

# Initialize DB Tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AIVOA.AI - Pharma QMS Customer Complaint Assistant",
    description="AI-Powered Customer Complaint Management System using LangGraph, Groq LLM & FastAPI",
    version="1.0.0"
)

# Enable CORS for React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health_check():
    return {"status": "online", "system": "AIVOA Pharma QMS Engine", "time": str(datetime.datetime.utcnow())}

@app.post("/api/extract-file")
async def extract_from_file(file: UploadFile = File(...), db: Session = Depends(get_db)):
    file_bytes = await file.read()
    raw_text = extract_text_from_file(file.filename, file_bytes)
    
    if not raw_text or raw_text.startswith("Error"):
        raise HTTPException(status_code=400, detail=f"Failed to parse file: {raw_text}")
        
    analysis = run_langgraph_pipeline(raw_text, file.filename)
    
    # Duplicate check against DB
    extracted_batch = analysis["extracted_data"].get("batch_number", "")
    is_duplicate = False
    duplicate_ref = None
    
    if extracted_batch and extracted_batch != "BATCH-UNKNOWN":
        existing = db.query(Complaint).filter(Complaint.batch_number == extracted_batch).first()
        if existing:
            is_duplicate = True
            duplicate_ref = existing.complaint_ref
            
    analysis["is_duplicate"] = is_duplicate
    analysis["duplicate_ref"] = duplicate_ref
    
    return analysis

@app.post("/api/extract-text")
async def extract_from_text(payload: dict, db: Session = Depends(get_db)):
    raw_text = payload.get("text", "")
    if not raw_text:
        raise HTTPException(status_code=400, detail="No text provided")
        
    analysis = run_langgraph_pipeline(raw_text, "pasted_text.txt")
    
    # Duplicate check
    extracted_batch = analysis["extracted_data"].get("batch_number", "")
    is_duplicate = False
    duplicate_ref = None
    
    if extracted_batch and extracted_batch != "BATCH-UNKNOWN":
        existing = db.query(Complaint).filter(Complaint.batch_number == extracted_batch).first()
        if existing:
            is_duplicate = True
            duplicate_ref = existing.complaint_ref
            
    analysis["is_duplicate"] = is_duplicate
    analysis["duplicate_ref"] = duplicate_ref
    
    return analysis

@app.post("/api/chat")
async def copilot_chat(payload: ChatRequestSchema):
    response_text = run_copilot_chat(payload.complaint_context, payload.user_message)
    return {"reply": response_text}

@app.post("/api/complaints")
def create_complaint(complaint_in: dict, db: Session = Depends(get_db)):
    ref_code = f"CMP-{datetime.datetime.utcnow().strftime('%Y%m%d')}-{uuid.uuid4().hex[:4].upper()}"
    
    new_complaint = Complaint(
        complaint_ref=ref_code,
        complaint_source=complaint_in.get("complaint_source", "Direct Entry"),
        customer_name=complaint_in.get("customer_name", "Unknown"),
        customer_code=complaint_in.get("customer_code", ""),
        contact_person=complaint_in.get("contact_person", ""),
        
        product_name=complaint_in.get("product_name", "Generic Product"),
        product_type=complaint_in.get("product_type", "FDF"),
        product_grade=complaint_in.get("product_grade", ""),
        batch_number=complaint_in.get("batch_number", "BATCH-000"),
        manufacturing_date=complaint_in.get("manufacturing_date", ""),
        expiry_date=complaint_in.get("expiry_date", ""),
        quantity_affected=float(complaint_in.get("quantity_affected") or 0.0),
        
        complaint_type=complaint_in.get("complaint_type", "Quality Defect"),
        complaint_date=complaint_in.get("complaint_date", str(datetime.date.today())),
        description=complaint_in.get("description", ""),
        
        initial_severity=complaint_in.get("initial_severity", "Major"),
        priority=complaint_in.get("priority", "Medium"),
        status=complaint_in.get("status", "Pending Triage"),
        
        ai_summary=complaint_in.get("ai_summary", ""),
        risk_score=int(complaint_in.get("risk_score") or 50),
        completeness_score=int(complaint_in.get("completeness_score") or 100),
        missing_fields=str(complaint_in.get("missing_fields") or []),
        suggested_capa=complaint_in.get("suggested_capa", ""),
        root_cause_analysis=complaint_in.get("root_cause_analysis", ""),
        is_duplicate=1 if complaint_in.get("is_duplicate") else 0,
        duplicate_ref=complaint_in.get("duplicate_ref", None)
    )
    
    db.add(new_complaint)
    db.commit()
    db.refresh(new_complaint)
    return {"message": "Complaint logged successfully", "complaint_ref": ref_code, "id": new_complaint.id}

@app.get("/api/complaints")
def list_complaints(db: Session = Depends(get_db)):
    items = db.query(Complaint).order_by(Complaint.id.desc()).all()
    res = []
    for item in items:
        res.append({
            "id": item.id,
            "complaint_ref": item.complaint_ref,
            "customer_name": item.customer_name,
            "product_name": item.product_name,
            "product_type": item.product_type,
            "batch_number": item.batch_number,
            "complaint_type": item.complaint_type,
            "initial_severity": item.initial_severity,
            "priority": item.priority,
            "status": item.status,
            "risk_score": item.risk_score,
            "created_at": item.created_at.strftime("%Y-%m-%d %H:%M")
        })
    return res
