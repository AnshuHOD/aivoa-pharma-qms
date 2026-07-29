from pydantic import BaseModel
from typing import Optional, List

class ComplaintExtractionSchema(BaseModel):
    complaint_source: Optional[str] = "Email / Document Upload"
    customer_name: Optional[str] = ""
    customer_code: Optional[str] = ""
    contact_person: Optional[str] = ""
    
    product_name: Optional[str] = ""
    product_type: Optional[str] = "FDF" # API or FDF
    product_grade: Optional[str] = ""
    batch_number: Optional[str] = ""
    manufacturing_date: Optional[str] = ""
    expiry_date: Optional[str] = ""
    quantity_affected: Optional[float] = 0.0
    
    complaint_type: Optional[str] = "Quality Defect"
    complaint_date: Optional[str] = ""
    description: Optional[str] = ""
    
    initial_severity: Optional[str] = "Major" # Critical, Major, Minor
    priority: Optional[str] = "Medium" # High, Medium, Low

class AIAnalysisResult(BaseModel):
    extracted_data: ComplaintExtractionSchema
    ai_summary: str
    completeness_score: int
    missing_fields: List[str]
    risk_score: int
    risk_classification: str # Critical, High, Moderate, Low
    root_cause_analysis: str
    suggested_capa: str

class ComplaintCreateSchema(ComplaintExtractionSchema):
    status: Optional[str] = "Pending Triage"

class ComplaintResponseSchema(ComplaintExtractionSchema):
    id: int
    complaint_ref: str
    status: str
    ai_summary: Optional[str] = None
    risk_score: Optional[int] = 50
    completeness_score: Optional[int] = 100
    missing_fields: Optional[str] = None
    suggested_capa: Optional[str] = None
    root_cause_analysis: Optional[str] = None
    is_duplicate: Optional[int] = 0
    duplicate_ref: Optional[str] = None
    created_at: str

    class Config:
        from_attributes = True

class ChatRequestSchema(BaseModel):
    complaint_context: dict
    user_message: str
