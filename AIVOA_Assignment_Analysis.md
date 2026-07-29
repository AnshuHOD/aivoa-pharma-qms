# AIVOA.AI — AI Product Engineer (Fresher) Assignment Analysis
**Role:** AI Product Engineer (Fresher) — Python & React (Remote)
**Company:** AIVOA.AI (https://aivoa.ai)
**Source:** Internshala application — Round 1 Assignment
**Assignment received:** 28 July 2026
**Submission deadline:** 30 July, 2026 (36–48 hours from receipt)

---

## 1. Objective

Build an **AI-Powered Customer Complaint Management System** for the **pharmaceutical manufacturing industry**, using:
- A provided reference UI screenshot
- A provided demo video (Google Drive link)

The system should replicate the demonstrated workflow, not necessarily the exact visual design.

---

## 2. Pre-Work (Before Writing Any Code)

- [ ] Watch the demo video completely: https://drive.google.com/file/d/1av2lzDPx8YMSzTrIz7w51HTRWBz3_5Nj/view?usp=sharing
- [ ] Read the full assignment document carefully
- [ ] Research **Quality Management System (QMS)** practices used by pharmaceutical companies that manufacture **API (Active Pharmaceutical Ingredient)** and **FDF (Finished Dosage Form)**
- [ ] Understand the purpose and role of the **Customer Complaint module** within a QMS

> Note from the company: they are **not** expecting domain expertise — curiosity, research effort, and problem-solving approach matter more than pre-existing pharma knowledge.

---

## 3. Mandatory Technology Stack

| Layer | Required Technology |
|---|---|
| Frontend | React + Redux (state management) |
| Backend | Python + FastAPI |
| AI Agent Framework | LangGraph |
| LLMs | Groq API — **gemma2-9b-it** (primary, need new API token); optionally **llama-3.3-70b-versatile** for extended context |
| Database | MySQL or PostgreSQL |
| Font | Google Inter |
| AI coding assistance | Gemini 2.5 Pro (1-month free trial) or ChatGPT 5.0 allowed for **all** coding/research — "zero human-written code" is explicitly permitted, but... |

**Important caveat (repeated twice in the doc):** Do NOT blindly copy-paste AI-generated code. You must **understand** what the code does and **adapt** it to match the demo's workflow — this will be tested at interview stage.

---

## 4. Reference UI — Two-Panel Layout

**Left panel — "Log Customer Complaint" form** (API & FDF Quality Assurance Module), with a "Pending Triage" status badge, organized into 4 sections:
1. **Origin & Customer Details** — Complaint Source, Customer Name
2. **Product & Batch Identification** — Product Name, Product Strength/Grade, Batch/Lot Number, Manufacturing Date, Expiry Date, Quantity Affected (kg)
3. **Complaint Details** — Complaint Type, Complaint Date, Detailed Complaint Description
4. **Initial Assessment & Priority** — Initial Severity (dropdown), Priority (dropdown)

Actions: `Reset Form` and `Save Complaint` buttons.

**Right panel — "AI Complaint Intake Assistant" (BETA)**
- Drag & drop zone for complaint documents, OR "Paste Complaint Text / Email"
- Supported formats: PDF, DOCX, TXT, EML (max size 10MB)
- Extraction progress bar (e.g., "Analyzing document content and extracting key details...")
- AI Assistant chat panel that guides the user and answers questions about the complaint
- Chat input: "Ask me anything about this complaint..."
- Disclaimer: "AI responses may contain errors. Please verify information."

### Core functional requirement
Uploading/pasting a complaint document should trigger AI-based extraction that **auto-populates the left-side form fields** — this end-to-end flow (upload → LangGraph AI pipeline → structured extraction → form population) is the heart of the assignment.

---

## 5. Implementation Requirements

- Follow the workflow shown in the demo video (not necessarily pixel-identical UI)
- Use the mandatory tech stack exactly as specified
- Functionality demonstrated in the video must be implemented, even if UI styling differs
- You may **fabricate realistic sample data**: pharmaceutical complaint PDFs, emails, or images for demo/testing purposes
- **Production-grade OCR/document parsing is explicitly NOT required** — a simpler/mocked extraction approach is acceptable

---

## 6. Bonus Features (Optional but "highly appreciated")

Any additional AI capabilities beyond the core flow are valued. Suggested examples:
- Complaint Completeness Checker
- Root Cause Recommendation
- Duplicate Complaint Detection
- CAPA (Corrective and Preventive Action) Recommendation
- Complaint Summary generation
- AI Risk Classification

---

## 7. Deliverables Checklist

Submit via form: https://forms.gle/JhB65RNgszHyBrBm7

- [ ] **GitHub repository link** (public or accessible)
- [ ] **Two video submissions**, 5–10 minutes each, that:
  - [ ] Demonstrate all implemented AI tools and frontend features working end-to-end
  - [ ] Walk through the **complete code**, in this order:
    1. User input (prompt / PDF / email upload) in the frontend
    2. Relevant frontend code
    3. API endpoints
    4. Backend processing logic
    5. AI/LangGraph agent workflow
    6. How the AI response populates the **Log Customer Complaint** form
    7. How it populates the **AI Copilot Risk Assessment**

---

## 8. Evaluation Signals (What They're Really Testing)

- **Curiosity & self-driven research** (QMS/pharma domain knowledge is not assumed, but must be researched)
- **Problem-solving approach**, not perfect polish
- **Genuine understanding of AI-generated code** — be ready to explain and modify your implementation live in an interview
- **Clean code and product thinking**
- Correct, faithful use of the **mandated stack** (React+Redux, FastAPI, LangGraph, Groq/gemma2-9b-it, SQL DB, Inter font)

---

## 9. Suggested Build Plan (Sequenced)

1. **Research phase (2–3 hrs):** QMS basics, API/FDF meaning, pharma customer complaint handling process, CAPA/root cause concepts
2. **Watch demo video** and note exact UI/UX flow, field names, and interaction sequence
3. **Scaffold repo:** React+Redux frontend, FastAPI backend, Postgres/MySQL schema for complaints
4. **Build the core form UI** (4 sections as listed above) with Inter font styling
5. **Build the AI Intake Assistant panel:** file upload + paste-text input, connect to backend
6. **Backend: LangGraph pipeline** — document/text ingestion → Groq LLM (gemma2-9b-it) extraction → structured JSON output matching form schema
7. **Wire extraction output to auto-populate the form fields** (this is the flagship feature — prioritize getting this fully working before bonus features)
8. **Add 1–2 bonus AI features** if time allows (Complaint Summary and AI Risk Classification are likely the fastest wins)
9. **Create sample test data:** 3–5 realistic fake pharma complaint documents (PDF/email/text) covering different complaint types and severities
10. **Record two demo videos** per the required structure
11. **Push to GitHub, clean up README, submit via the Google Form**

---

## 10. Open Questions / Risks to Flag Before Starting

- Groq API token for `gemma2-9b-it` needs to be created — check current rate limits/availability on https://console.groq.com/docs/models
- "AI Copilot Risk Assessment" is mentioned in the deliverables section but not explicitly detailed in the earlier UI description — clarify from the demo video whether this is part of the right-hand assistant panel or a separate section
- Tight timeline (36–48 hrs) — prioritize the core upload → extract → populate flow over bonus features if time is short
