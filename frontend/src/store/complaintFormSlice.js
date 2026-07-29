import { createSlice } from '@reduxjs/toolkit';

const initialFormState = {
  // Section 1: Origin & Customer Details
  complaint_source: 'Email / Customer Portal',
  customer_name: '',
  customer_code: '',
  contact_person: '',

  // Section 2: Product & Batch Identification
  product_name: '',
  product_type: 'FDF', // API or FDF
  product_grade: '',
  batch_number: '',
  manufacturing_date: '',
  expiry_date: '',
  quantity_affected: '',

  // Section 3: Complaint Details
  complaint_type: 'Physical Appearance / Quality',
  complaint_date: new Date().toISOString().split('T')[0],
  description: '',

  // Section 4: Initial Assessment & Priority
  initial_severity: 'Major', // Critical, Major, Minor
  priority: 'Medium', // High, Medium, Low
  status: 'Pending Triage',

  // Field highlights for auto-populated state visual feedback
  highlightedFields: {}
};

const complaintFormSlice = createSlice({
  name: 'complaintForm',
  initialState: initialFormState,
  reducers: {
    updateFormField: (state, action) => {
      const { field, value } = action.payload;
      state[field] = value;
      // Remove highlight when manually edited
      if (state.highlightedFields[field]) {
        delete state.highlightedFields[field];
      }
    },
    populateFromExtractedData: (state, action) => {
      const extracted = action.payload;
      const newHighlights = {};

      Object.keys(extracted).forEach((key) => {
        if (extracted[key] !== undefined && extracted[key] !== null && extracted[key] !== '') {
          state[key] = extracted[key];
          newHighlights[key] = true;
        }
      });

      state.highlightedFields = newHighlights;
    },
    resetForm: (state) => {
      return {
        ...initialFormState,
        complaint_date: new Date().toISOString().split('T')[0]
      };
    },
    clearHighlights: (state) => {
      state.highlightedFields = {};
    }
  }
});

export const { updateFormField, populateFromExtractedData, resetForm, clearHighlights } = complaintFormSlice.actions;
export default complaintFormSlice.reducer;
