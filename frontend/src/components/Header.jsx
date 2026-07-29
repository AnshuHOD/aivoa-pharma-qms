import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { SAMPLE_COMPLAINTS } from '../sampleData/samples';
import { populateFromExtractedData, resetForm } from '../store/complaintFormSlice';
import { startExtraction, finishExtraction, failExtraction } from '../store/aiAssistantSlice';
import { Shield, Sparkles, History, FileText, Database, CheckCircle } from 'lucide-react';
import axios from 'axios';

export default function Header({ onOpenHistory }) {
  const dispatch = useDispatch();
  const [selectedSample, setSelectedSample] = useState('');

  const handleSampleChange = async (e) => {
    const sampleId = e.target.value;
    setSelectedSample(sampleId);
    if (!sampleId) return;

    const sample = SAMPLE_COMPLAINTS.find((s) => s.id === sampleId);
    if (!sample) return;

    dispatch(startExtraction('Processing sample pharma complaint document...'));

    try {
      // Call backend API for sample extraction
      const res = await axios.post('/api/extract-text', { text: sample.text });
      dispatch(populateFromExtractedData(res.data.extracted_data));
      dispatch(finishExtraction(res.data));
    } catch (err) {
      dispatch(failExtraction(err.message || 'Sample extraction failed'));
    }
  };

  return (
    <header className="qms-header">
      <div className="header-brand">
        <div className="brand-icon-wrapper">
          <Shield className="brand-icon" size={26} />
        </div>
        <div className="brand-title">
          <div className="brand-main">
            AIVOA<span className="brand-accent">.AI</span> QMS
          </div>
          <div className="brand-sub">Pharmaceutical QA & Customer Complaint Management System</div>
        </div>
      </div>

      <div className="header-actions">
        {/* Sample Complaint Selector for instant testing & demo */}
        <div className="sample-selector-wrapper">
          <Sparkles size={16} className="sparkle-icon" />
          <select
            value={selectedSample}
            onChange={handleSampleChange}
            className="sample-select"
          >
            <option value="">-- Load Sample Pharma Complaint --</option>
            {SAMPLE_COMPLAINTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <button className="btn-audit" onClick={onOpenHistory}>
          <History size={16} />
          <span>Complaint Audit Log</span>
        </button>

        <div className="sys-status-badge">
          <span className="pulse-dot"></span>
          <span>Groq LangGraph: Active</span>
        </div>
      </div>
    </header>
  );
}
