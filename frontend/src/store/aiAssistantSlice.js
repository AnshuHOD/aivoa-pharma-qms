import { createSlice } from '@reduxjs/toolkit';

const initialAIState = {
  isExtracting: false,
  extractionProgress: 0,
  extractionStatusText: '',
  
  // AI Insights
  aiSummary: '',
  completenessScore: 100,
  missingFields: [],
  riskScore: 50,
  riskClassification: 'Moderate Risk',
  rootCauseAnalysis: '',
  suggestedCAPA: '',
  
  // Duplicate check
  isDuplicate: false,
  duplicateRef: null,
  
  // Chat History
  chatMessages: [
    {
      id: 'msg-init',
      sender: 'assistant',
      text: 'Hello! I am your AIVOA Pharma QMS AI Intake Assistant. Upload a PDF/DOCX/EML complaint document or paste complaint text to auto-populate the form and analyze quality risk.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ],
  isChatLoading: false
};

const aiAssistantSlice = createSlice({
  name: 'aiAssistant',
  initialState: initialAIState,
  reducers: {
    startExtraction: (state, action) => {
      state.isExtracting = true;
      state.extractionProgress = 15;
      state.extractionStatusText = action.payload || 'Analyzing document content and extracting key details...';
    },
    updateExtractionProgress: (state, action) => {
      state.extractionProgress = action.payload.progress;
      if (action.payload.text) {
        state.extractionStatusText = action.payload.text;
      }
    },
    finishExtraction: (state, action) => {
      const data = action.payload;
      state.isExtracting = false;
      state.extractionProgress = 100;
      state.extractionStatusText = 'Extraction Complete!';
      
      state.aiSummary = data.ai_summary || '';
      state.completenessScore = data.completeness_score !== undefined ? data.completeness_score : 100;
      state.missingFields = data.missing_fields || [];
      state.riskScore = data.risk_score || 50;
      state.riskClassification = data.risk_classification || 'Moderate Risk';
      state.rootCauseAnalysis = data.root_cause_analysis || '';
      state.suggestedCAPA = data.suggested_capa || '';
      
      state.isDuplicate = data.is_duplicate || false;
      state.duplicateRef = data.duplicate_ref || null;

      // Add extraction notification to chat
      state.chatMessages.push({
        id: `msg-${Date.now()}`,
        sender: 'assistant',
        text: `✅ Document Extracted Successfully! Form auto-populated. Completeness Score: ${state.completenessScore}%. Risk Classification: ${state.riskClassification}.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    },
    failExtraction: (state, action) => {
      state.isExtracting = false;
      state.extractionProgress = 0;
      state.extractionStatusText = 'Extraction Failed';
      state.chatMessages.push({
        id: `msg-${Date.now()}`,
        sender: 'assistant',
        text: `⚠️ Error during extraction: ${action.payload}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    },
    addChatMessage: (state, action) => {
      state.chatMessages.push(action.payload);
    },
    setChatLoading: (state, action) => {
      state.isChatLoading = action.payload;
    },
    resetAIState: () => {
      return initialAIState;
    }
  }
});

export const {
  startExtraction,
  updateExtractionProgress,
  finishExtraction,
  failExtraction,
  addChatMessage,
  setChatLoading,
  resetAIState
} = aiAssistantSlice.actions;

export default aiAssistantSlice.reducer;
