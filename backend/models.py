from sqlalchemy import Column, Integer, String, Text, DateTime, Float
from datetime import datetime
try:
    from backend.database import Base
except ImportError:
    from database import Base

class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)
    complaint_ref = Column(String(50), unique=True, index=True)
    
    # Section 1: Origin & Customer Details
    complaint_source = Column(String(100)) # e.g. Email, Hospital Portal, Distributor Report
    customer_name = Column(String(200))
    customer_code = Column(String(100), nullable=True)
    contact_person = Column(String(100), nullable=True)
    
    # Section 2: Product & Batch Identification
    product_name = Column(String(200))
    product_type = Column(String(50)) # API vs FDF
    product_grade = Column(String(100), nullable=True) # Strength/Grade e.g. 500mg, USP Grade
    batch_number = Column(String(100))
    manufacturing_date = Column(String(50), nullable=True)
    expiry_date = Column(String(50), nullable=True)
    quantity_affected = Column(Float, default=0.0) # in kg or units
    
    # Section 3: Complaint Details
    complaint_type = Column(String(100)) # Contamination, Packaging Defect, Assay Failure, Labeling Error, Physical Appearance
    complaint_date = Column(String(50))
    description = Column(Text)
    
    # Section 4: Initial Assessment & Priority
    initial_severity = Column(String(50), default="Major") # Critical, Major, Minor
    priority = Column(String(50), default="Medium") # High, Medium, Low
    status = Column(String(50), default="Pending Triage") # Pending Triage, Under Investigation, CAPA Initiated, Closed
    
    # AI Enrichment & Audit Fields
    ai_summary = Column(Text, nullable=True)
    risk_score = Column(Integer, default=50) # 1-100
    completeness_score = Column(Integer, default=100)
    missing_fields = Column(Text, nullable=True) # JSON list string
    suggested_capa = Column(Text, nullable=True)
    root_cause_analysis = Column(Text, nullable=True)
    is_duplicate = Column(Integer, default=0) # 0 or 1
    duplicate_ref = Column(String(50), nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)
