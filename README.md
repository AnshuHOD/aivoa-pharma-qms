# AIVOA.AI — AI-Powered Customer Complaint Management System (Pharma QMS)

[![Pharma QMS](https://img.shields.io/badge/Industry-Pharmaceutical_QMS-blue.svg)](#)
[![Stack](https://img.shields.io/badge/Stack-React_|_Redux_|_FastAPI_|_LangGraph-indigo.svg)](#)
[![LLM](https://img.shields.io/badge/LLM-Groq_gemma2--9b--it-cyan.svg)](#)

An enterprise-grade **AI Customer Complaint Management System** designed for **API (Active Pharmaceutical Ingredient)** and **FDF (Finished Dosage Form)** Quality Assurance modules in compliance with GMP, FDA 21 CFR Part 211, and ISO 13485 standards.

---

## 🌟 Key Features

1. **Two-Panel QMS Workspace**:
   - **Left Panel ("Log Customer Complaint")**: 4 structured sections (Origin & Customer, Product & Batch, Complaint Details, Initial Assessment & Priority) with "Pending Triage" badge and field highlight micro-animations.
   - **Right Panel ("AI Complaint Intake Assistant BETA")**: Drag & Drop file ingestion (PDF, DOCX, TXT, EML up to 10MB), text paste, progress bar, interactive AI Copilot Chat, and risk analytics.
2. **End-to-End Extraction Flow**: Ingesting a document triggers a multi-stage **LangGraph Pipeline** to extract entities, score completeness, assess risk, and **auto-populate the Left Panel form fields** in under 2 seconds.
3. **AI Copilot Risk & CAPA Engine**: Generates 5-Why Root Cause Analyses and FDA-compliant CAPA (Corrective and Preventive Action) recommendations.
4. **Duplicate Complaint Detection**: Semantic & database batch matching flags recurring lot defects.
5. **Pre-Loaded Sample Data**: 1-click loading of realistic API (e.g. Paracetamol Assay Failure) and FDF (e.g. Amoxicillin Discoloration) complaints for instant testing and video recording.

---

## 🏗️ Architecture & LangGraph Agent Pipeline

```mermaid
graph TD
    A[Upload PDF / EML / Text] --> B[FastAPI /api/extract-file]
    B --> C[LangGraph Agent Graph]
    C --> D[Node 1: Groq LLM gemma2-9b-it Entity Extraction]
    D --> E[Node 2: Completeness & Risk Scoring Node]
    E --> F[Node 3: 5-Why Root Cause & CAPA Generation Node]
    F --> G[JSON Extraction Payload]
    G --> H[React Redux Store State]
    H --> I[Auto-Populate Left Panel Form Fields]
```

---

## 🛠️ Mandatory Tech Stack

| Layer | Technology Used |
|---|---|
| **Frontend** | React 18 + Redux Toolkit + Vite |
| **Backend** | Python 3.12 + FastAPI + Uvicorn |
| **AI Framework** | LangGraph + LangChain |
| **LLM Provider** | Groq API (`gemma2-9b-it` / `llama-3.3-70b-versatile`) with rule-based fallback |
| **Database** | SQLite / SQLAlchemy |
| **Design / Typography** | Google Inter Font + Glassmorphic Dark Design System |

---

## 🚀 Quick Start & How to Run Locally

### Prerequisites
- Python 3.10+
- Node.js 18+

### 1. Run Backend (FastAPI)
```bash
# Navigate to backend directory
cd backend

# (Optional) Add your Groq API Key to .env file
echo "GROQ_API_KEY=your_groq_api_key_here" > .env

# Install Python requirements
pip install -r requirements.txt

# Start FastAPI server
uvicorn main:app --reload --port 8000
```
Backend API will run at `http://localhost:8000` (Swagger docs at `http://localhost:8000/docs`).

### 2. Run Frontend (React)
Open a new terminal window:
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start Vite dev server
npm run dev
```
Frontend will run at `http://localhost:3000`.

---

## 🎥 Video Recording Walkthrough Guide

When recording the **two 5-10 minute submission videos**, follow this exact order:

1. **User Input Demonstration**: Drag & drop `sample_data/Paracetamol_API_Assay_Failure.txt` or select a sample from the header dropdown.
2. **Auto-Form Population**: Show how the extracted JSON populates the 4 sections on the left panel with highlights.
3. **Frontend Code Review**: Highlight `LeftPanelForm.jsx`, `RightPanelAssistant.jsx`, and Redux slices.
4. **Backend API Review**: Show FastAPI endpoints in `backend/main.py`.
5. **AI / LangGraph Agent Workflow**: Explain `backend/langgraph_agent.py` state graph, entity extraction, completeness score, and CAPA logic.
6. **AI Risk Assessment & Chat**: Demonstrate asking the AI Copilot questions in the right panel chat.

---

## 📄 License & Contact
Built for **AIVOA.AI — AI Product Engineer Assignment**.
