import React, { useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  startExtraction, 
  updateExtractionProgress, 
  finishExtraction, 
  failExtraction, 
  addChatMessage, 
  setChatLoading 
} from '../store/aiAssistantSlice';
import { populateFromExtractedData } from '../store/complaintFormSlice';
import { 
  UploadCloud, 
  FileText, 
  Send, 
  Sparkles, 
  CheckCircle, 
  AlertCircle, 
  Bot, 
  User, 
  ShieldAlert, 
  Activity, 
  ListChecks, 
  FileSearch 
} from 'lucide-react';
import axios from 'axios';

export default function RightPanelAssistant() {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.complaintForm);
  const aiState = useSelector((state) => state.aiAssistant);

  const [pasteText, setPasteText] = useState('');
  const [activeTab, setActiveTab] = useState('upload'); // 'upload', 'paste'
  const [chatInput, setChatInput] = useState('');
  const fileInputRef = useRef(null);

  // File Upload Handler
  const handleFileUpload = async (file) => {
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert('File size exceeds 10MB limit!');
      return;
    }

    dispatch(startExtraction(`Extracting and analyzing file: ${file.name}...`));

    const data = new FormData();
    data.append('file', file);

    try {
      // Simulate progress updates for smooth UX
      setTimeout(() => dispatch(updateExtractionProgress({ progress: 45, text: 'Running LangGraph Entity Extraction...' })), 400);
      setTimeout(() => dispatch(updateExtractionProgress({ progress: 80, text: 'Evaluating Quality Risk & CAPA Suggestions...' })), 900);

      const res = await axios.post('/api/extract-file', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      dispatch(populateFromExtractedData(res.data.extracted_data));
      dispatch(finishExtraction(res.data));
    } catch (err) {
      dispatch(failExtraction(err.response?.data?.detail || err.message));
    }
  };

  // Text Paste Extraction Handler
  const handleTextExtract = async () => {
    if (!pasteText.trim()) {
      alert('Please paste complaint text or email content first!');
      return;
    }

    dispatch(startExtraction('Analyzing pasted complaint text with LangGraph agent...'));

    try {
      setTimeout(() => dispatch(updateExtractionProgress({ progress: 50, text: 'Extracting product, batch & complaint details...' })), 400);
      setTimeout(() => dispatch(updateExtractionProgress({ progress: 85, text: 'Calculating Completeness & Risk metrics...' })), 900);

      const res = await axios.post('/api/extract-text', { text: pasteText });
      dispatch(populateFromExtractedData(res.data.extracted_data));
      dispatch(finishExtraction(res.data));
    } catch (err) {
      dispatch(failExtraction(err.response?.data?.detail || err.message));
    }
  };

  // Drag & Drop handlers
  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  // Copilot Chat Handler
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!chatInput.trim() || aiState.isChatLoading) return;

    const userText = chatInput;
    setChatInput('');

    // Add user message to Redux chat
    dispatch(
      addChatMessage({
        id: `user-${Date.now()}`,
        sender: 'user',
        text: userText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      })
    );

    dispatch(setChatLoading(true));

    try {
      const res = await axios.post('/api/chat', {
        complaint_context: formData,
        user_message: userText
      });

      dispatch(
        addChatMessage({
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          text: res.data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        })
      );
    } catch (err) {
      dispatch(
        addChatMessage({
          id: `bot-err-${Date.now()}`,
          sender: 'assistant',
          text: `Error connecting to AI Copilot: ${err.message}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        })
      );
    } finally {
      dispatch(setChatLoading(false));
    }
  };

  return (
    <div className="right-panel-card">
      <div className="panel-header">
        <div className="header-title-wrapper">
          <Sparkles className="title-icon text-indigo" size={20} />
          <h2 className="panel-title">AI Complaint Intake Assistant</h2>
          <span className="badge-beta">BETA</span>
        </div>
      </div>

      {/* INPUT METHOD TOGGLE TABS */}
      <div className="intake-tabs">
        <button
          className={`tab-btn ${activeTab === 'upload' ? 'active' : ''}`}
          onClick={() => setActiveTab('upload')}
        >
          <UploadCloud size={16} />
          <span>Upload File (PDF/DOCX/EML)</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'paste' ? 'active' : ''}`}
          onClick={() => setActiveTab('paste')}
        >
          <FileText size={16} />
          <span>Paste Text / Email</span>
        </button>
      </div>

      {/* INTAKE SECTION */}
      <div className="intake-body">
        {activeTab === 'upload' ? (
          <div
            className="dropzone"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: 'none' }}
              accept=".pdf,.docx,.doc,.txt,.eml"
              onChange={(e) => e.target.files[0] && handleFileUpload(e.target.files[0])}
            />
            <div className="dropzone-content">
              <UploadCloud className="upload-icon" size={36} />
              <p className="drop-title">Drag & drop complaint documents here</p>
              <p className="drop-subtitle">Supported formats: PDF, DOCX, TXT, EML (Max 10MB)</p>
              <button type="button" className="btn-browse">Browse Files</button>
            </div>
          </div>
        ) : (
          <div className="paste-area">
            <textarea
              rows="4"
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder="Paste complaint email, lab report, or customer message here..."
            ></textarea>
            <button
              onClick={handleTextExtract}
              disabled={aiState.isExtracting}
              className="btn-extract"
            >
              <Sparkles size={16} />
              <span>{aiState.isExtracting ? 'Extracting Data...' : 'Extract & Auto-Populate Form'}</span>
            </button>
          </div>
        )}

        {/* EXTRACTION PROGRESS BAR */}
        {aiState.isExtracting && (
          <div className="progress-card">
            <div className="progress-header">
              <span className="progress-text">{aiState.extractionStatusText}</span>
              <span className="progress-val">{aiState.extractionProgress}%</span>
            </div>
            <div className="progress-bar-bg">
              <div
                className="progress-bar-fill"
                style={{ width: `${aiState.extractionProgress}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* AI COMPLETER & RISK INSIGHTS CARDS */}
      {aiState.aiSummary && (
        <div className="insights-container">
          <div className="metrics-grid">
            {/* Completeness Card */}
            <div className="metric-card">
              <div className="metric-header">
                <ListChecks size={16} className="text-emerald" />
                <span>Completeness</span>
              </div>
              <div className="metric-value text-emerald">{aiState.completenessScore}%</div>
              {aiState.missingFields.length > 0 ? (
                <div className="metric-tag missing">Missing: {aiState.missingFields.join(', ')}</div>
              ) : (
                <div className="metric-tag complete">✓ All Required Fields Found</div>
              )}
            </div>

            {/* AI Risk Classification Card */}
            <div className="metric-card">
              <div className="metric-header">
                <ShieldAlert size={16} className="text-amber" />
                <span>Risk Index</span>
              </div>
              <div className="metric-value text-amber">{aiState.riskScore}/100</div>
              <div className="metric-tag risk">{aiState.riskClassification}</div>
            </div>
          </div>

          {/* Root Cause & CAPA AI Accordions */}
          {aiState.suggestedCAPA && (
            <div className="capa-preview-box">
              <div className="capa-title">
                <Activity size={16} className="text-indigo" />
                <strong>Suggested CAPA Action (FDA/GMP compliant)</strong>
              </div>
              <pre className="capa-text">{aiState.suggestedCAPA}</pre>
            </div>
          )}
        </div>
      )}

      {/* AI COPILOT CHAT PANEL */}
      <div className="chat-panel">
        <div className="chat-header">
          <Bot size={18} className="text-indigo" />
          <span>AI QA Copilot Chat</span>
        </div>

        <div className="chat-messages">
          {aiState.chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={`chat-bubble-wrapper ${msg.sender === 'user' ? 'user' : 'assistant'}`}
            >
              <div className="chat-avatar">
                {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
              </div>
              <div className="chat-bubble">
                <div className="chat-text">{msg.text}</div>
                <div className="chat-time">{msg.timestamp}</div>
              </div>
            </div>
          ))}
          {aiState.isChatLoading && (
            <div className="chat-bubble-wrapper assistant">
              <div className="chat-avatar"><Bot size={14} /></div>
              <div className="chat-bubble typing">AI is thinking...</div>
            </div>
          )}
        </div>

        <form onSubmit={handleSendMessage} className="chat-input-form">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Ask me anything about this complaint..."
          />
          <button type="submit" disabled={!chatInput.trim() || aiState.isChatLoading} className="btn-send">
            <Send size={16} />
          </button>
        </form>
        <div className="chat-disclaimer">
          AI responses may contain errors. Please verify information per SOP-QA-042.
        </div>
      </div>
    </div>
  );
}
