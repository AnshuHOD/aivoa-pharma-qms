import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateFormField, resetForm } from '../store/complaintFormSlice';
import { resetAIState } from '../store/aiAssistantSlice';
import { 
  Building2, 
  PackageCheck, 
  FileWarning, 
  AlertOctagon, 
  RotateCcw, 
  Save, 
  CheckCircle2, 
  Layers, 
  AlertTriangle 
} from 'lucide-react';
import axios from 'axios';
import confetti from 'canvas-confetti';

export default function LeftPanelForm({ onSaveSuccess }) {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.complaintForm);
  const aiData = useSelector((state) => state.aiAssistant);

  const [saving, setSaving] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState(null);

  const handleChange = (field, value) => {
    dispatch(updateFormField({ field, value }));
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all form fields?')) {
      dispatch(resetForm());
      dispatch(resetAIState());
      setSaveSuccessMsg(null);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccessMsg(null);

    const payload = {
      ...formData,
      ai_summary: aiData.aiSummary,
      risk_score: aiData.riskScore,
      completeness_score: aiData.completenessScore,
      missing_fields: JSON.stringify(aiData.missingFields),
      suggested_capa: aiData.suggestedCAPA,
      root_cause_analysis: aiData.rootCauseAnalysis,
      is_duplicate: aiData.isDuplicate,
      duplicate_ref: aiData.duplicateRef
    };

    try {
      const res = await axios.post('/api/complaints', payload);
      setSaving(false);
      setSaveSuccessMsg(`Complaint logged! Ref: ${res.data.complaint_ref}`);

      // Trigger Confetti effect for polished feel
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });

      if (onSaveSuccess) onSaveSuccess();
    } catch (err) {
      setSaving(false);
      alert(`Error saving complaint: ${err.message}`);
    }
  };

  const isFieldHighlighted = (field) => {
    return !!formData.highlightedFields[field];
  };

  return (
    <div className="left-panel-card">
      <div className="panel-header">
        <div>
          <h2 className="panel-title">Log Customer Complaint</h2>
          <p className="panel-subtitle">API & FDF Quality Assurance Module — QMS SOP-QA-042</p>
        </div>
        <div className="badge-triage">
          <span className="dot-yellow"></span>
          {formData.status}
        </div>
      </div>

      {/* Duplicate Warning Alert if detected by AI */}
      {aiData.isDuplicate && (
        <div className="alert-duplicate">
          <AlertTriangle size={18} />
          <div>
            <strong>Potential Duplicate Batch Defect Detected!</strong> Matches existing complaint ref: <em>{aiData.duplicateRef}</em>.
          </div>
        </div>
      )}

      {saveSuccessMsg && (
        <div className="alert-success">
          <CheckCircle2 size={18} />
          <span>{saveSuccessMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="complaint-form">
        {/* SECTION 1: ORIGIN & CUSTOMER DETAILS */}
        <div className="form-section">
          <div className="section-header">
            <Building2 className="section-icon" size={18} />
            <h3>1. Origin & Customer Details</h3>
          </div>
          <div className="form-grid-2">
            <div className={`form-group ${isFieldHighlighted('complaint_source') ? 'highlighted' : ''}`}>
              <label>Complaint Source</label>
              <input
                type="text"
                value={formData.complaint_source}
                onChange={(e) => handleChange('complaint_source', e.target.value)}
                placeholder="e.g. Email, Hospital Report, QC Portal"
                required
              />
            </div>
            <div className={`form-group ${isFieldHighlighted('customer_name') ? 'highlighted' : ''}`}>
              <label>Customer / Facility Name *</label>
              <input
                type="text"
                value={formData.customer_name}
                onChange={(e) => handleChange('customer_name', e.target.value)}
                placeholder="e.g. Apex Hospital / MedDistributor"
                required
              />
            </div>
            <div className={`form-group ${isFieldHighlighted('customer_code') ? 'highlighted' : ''}`}>
              <label>Customer Account Code</label>
              <input
                type="text"
                value={formData.customer_code}
                onChange={(e) => handleChange('customer_code', e.target.value)}
                placeholder="e.g. CUST-APX-901"
              />
            </div>
            <div className={`form-group ${isFieldHighlighted('contact_person') ? 'highlighted' : ''}`}>
              <label>Contact Person / QA Officer</label>
              <input
                type="text"
                value={formData.contact_person}
                onChange={(e) => handleChange('contact_person', e.target.value)}
                placeholder="e.g. Dr. Sarah Jenkins"
              />
            </div>
          </div>
        </div>

        {/* SECTION 2: PRODUCT & BATCH IDENTIFICATION */}
        <div className="form-section">
          <div className="section-header">
            <PackageCheck className="section-icon" size={18} />
            <h3>2. Product & Batch Identification</h3>
            <div className="type-toggle">
              <button
                type="button"
                className={`toggle-btn ${formData.product_type === 'API' ? 'active' : ''}`}
                onClick={() => handleChange('product_type', 'API')}
              >
                API (Active Ingredient)
              </button>
              <button
                type="button"
                className={`toggle-btn ${formData.product_type === 'FDF' ? 'active' : ''}`}
                onClick={() => handleChange('product_type', 'FDF')}
              >
                FDF (Finished Dosage)
              </button>
            </div>
          </div>

          <div className="form-grid-2">
            <div className={`form-group ${isFieldHighlighted('product_name') ? 'highlighted' : ''}`}>
              <label>Product Name *</label>
              <input
                type="text"
                value={formData.product_name}
                onChange={(e) => handleChange('product_name', e.target.value)}
                placeholder="e.g. Paracetamol API / Amoxicillin 500mg"
                required
              />
            </div>
            <div className={`form-group ${isFieldHighlighted('product_grade') ? 'highlighted' : ''}`}>
              <label>Product Strength / Grade</label>
              <input
                type="text"
                value={formData.product_grade}
                onChange={(e) => handleChange('product_grade', e.target.value)}
                placeholder="e.g. 500mg USP Grade / Micronized"
              />
            </div>
            <div className={`form-group ${isFieldHighlighted('batch_number') ? 'highlighted' : ''}`}>
              <label>Batch / Lot Number *</label>
              <input
                type="text"
                value={formData.batch_number}
                onChange={(e) => handleChange('batch_number', e.target.value)}
                placeholder="e.g. PAR-API-99420"
                required
              />
            </div>
            <div className={`form-group ${isFieldHighlighted('quantity_affected') ? 'highlighted' : ''}`}>
              <label>Quantity Affected (kg / units)</label>
              <input
                type="number"
                step="0.1"
                value={formData.quantity_affected}
                onChange={(e) => handleChange('quantity_affected', e.target.value)}
                placeholder="e.g. 250.0"
              />
            </div>
            <div className={`form-group ${isFieldHighlighted('manufacturing_date') ? 'highlighted' : ''}`}>
              <label>Manufacturing Date</label>
              <input
                type="date"
                value={formData.manufacturing_date}
                onChange={(e) => handleChange('manufacturing_date', e.target.value)}
              />
            </div>
            <div className={`form-group ${isFieldHighlighted('expiry_date') ? 'highlighted' : ''}`}>
              <label>Expiry Date</label>
              <input
                type="date"
                value={formData.expiry_date}
                onChange={(e) => handleChange('expiry_date', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: COMPLAINT DETAILS */}
        <div className="form-section">
          <div className="section-header">
            <FileWarning className="section-icon" size={18} />
            <h3>3. Complaint Details</h3>
          </div>
          <div className="form-grid-2">
            <div className={`form-group ${isFieldHighlighted('complaint_type') ? 'highlighted' : ''}`}>
              <label>Complaint Type Category</label>
              <select
                value={formData.complaint_type}
                onChange={(e) => handleChange('complaint_type', e.target.value)}
              >
                <option value="Physical Appearance / Discoloration">Physical Appearance / Discoloration</option>
                <option value="Assay / Purity Failure (OOS)">Assay / Purity Failure (OOS)</option>
                <option value="Packaging & Seal Integrity Defect">Packaging & Seal Integrity Defect</option>
                <option value="Contamination / Foreign Matter">Contamination / Foreign Matter</option>
                <option value="Labeling / Regulatory Misprint">Labeling / Regulatory Misprint</option>
                <option value="Dissolution / Disintegration Defect">Dissolution / Disintegration Defect</option>
              </select>
            </div>
            <div className={`form-group ${isFieldHighlighted('complaint_date') ? 'highlighted' : ''}`}>
              <label>Complaint Receipt Date</label>
              <input
                type="date"
                value={formData.complaint_date}
                onChange={(e) => handleChange('complaint_date', e.target.value)}
              />
            </div>
          </div>
          <div className={`form-group full-width ${isFieldHighlighted('description') ? 'highlighted' : ''}`}>
            <label>Detailed Complaint Description *</label>
            <textarea
              rows="4"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Paste or enter full complaint observation details..."
              required
            ></textarea>
          </div>
        </div>

        {/* SECTION 4: INITIAL ASSESSMENT & PRIORITY */}
        <div className="form-section">
          <div className="section-header">
            <AlertOctagon className="section-icon" size={18} />
            <h3>4. Initial Assessment & Priority</h3>
          </div>
          <div className="form-grid-2">
            <div className={`form-group ${isFieldHighlighted('initial_severity') ? 'highlighted' : ''}`}>
              <label>Initial Severity</label>
              <select
                value={formData.initial_severity}
                onChange={(e) => handleChange('initial_severity', e.target.value)}
              >
                <option value="Critical">Critical (Patient Safety / OOS)</option>
                <option value="Major">Major (Regulatory / Functionality)</option>
                <option value="Minor">Minor (Cosmetic / Outer Packaging)</option>
              </select>
            </div>
            <div className={`form-group ${isFieldHighlighted('priority') ? 'highlighted' : ''}`}>
              <label>Investigation Priority</label>
              <select
                value={formData.priority}
                onChange={(e) => handleChange('priority', e.target.value)}
              >
                <option value="High">High (Immediate Triage & Quarantine)</option>
                <option value="Medium">Medium (Standard 7-Day QA Review)</option>
                <option value="Low">Low (Routine Batch Record Audit)</option>
              </select>
            </div>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="form-actions">
          <button type="button" onClick={handleReset} className="btn-reset">
            <RotateCcw size={16} />
            <span>Reset Form</span>
          </button>

          <button type="submit" disabled={saving} className="btn-save">
            <Save size={16} />
            <span>{saving ? 'Saving to QMS Database...' : 'Save Complaint Record'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
