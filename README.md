# SkillBridge AI — AI-Powered Education & Career Intelligence Platform

**Problem Statement 01:** AI-Powered Education & Career Intelligence Platform  
**Design System:** Light-Mode Liquid Glass (`#F3F6FA` Alabaster, `#0F172A` Deep Slate, `#059669` Emerald, `#D97706` Amber)

## Project Structure
```text
skillbridge-ai/
├── backend/
│   ├── models/
│   │   ├── student_performance.csv      # 1,200-row realistic academic dataset
│   │   └── student_predictor.joblib     # Pre-trained Random Forest Regressor & Classifier
│   ├── database.py                      # Supabase client with automatic SQLite fallback
│   ├── main.py                          # FastAPI REST endpoints + PDF parser + Gemini 2.5 Flash
│   ├── train_model.py                   # Standalone ML dataset & training pipeline
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   └── src/
│       ├── app/
│       │   ├── analyzer/page.tsx        # Module 1: Resume Analyzer & Career Match Engine
│       │   ├── roadmap/page.tsx         # Module 2: 4-Week Personalized Learning Roadmap
│       │   ├── predictor/page.tsx       # Module 3: Student Academic Performance Predictor
│       │   └── interview/page.tsx       # Module 4: AI Mock Interview & Career Coach
│       ├── components/AppShell.tsx      # Liquid Glass navigation shell & demo loader
│       ├── context/StudentContext.tsx   # Shared state across all 4 workspaces
│       └── types/skillbridge.ts         # Strict TypeScript interfaces
└── stitch-ui/                           # Original Google Stitch design system & screens
```

## Quick Local Setup

### 1. Start the Backend (Python FastAPI + ML)
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
python train_model.py
# Optional: copy .env.example to .env and add GEMINI_API_KEY (built-in smart fallback works even without a key)
uvicorn main:app --reload --port 8000
```

### 2. Start the Frontend (Next.js 14)
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```

Visit **http://localhost:3000** in your browser. It opens directly into the Student Workspace (`/analyzer`) with the **"Load Sample Student Profile"** one-click demo button ready for evaluation.
