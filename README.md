<div align="center">

# 🌙 Sleep Quality Advisor — Fuzzy Logic & Gemini AI Coach

[![React](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Gemini AI](https://img.shields.io/badge/Google%20Gemini-00D4FF?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev)

*Interactive Mamdani fuzzy-logic sleep quality analyzer paired with an AI sleep coach.*

</div>

## 🧠 Overview

**Sleep Quality Advisor** combines a transparent **Mamdani Fuzzy Inference System** with **Google Gemini** to evaluate sleep hygiene and provide actionable, personalized guidance. Instead of a black-box score, users can visually inspect how their sleep duration, pre-bed screen time, and stress levels activate membership functions and fire fuzzy rules in real time.

## ✨ Features

- **Mamdani Fuzzy Inference Engine (`App.tsx`):**
  - **3 Crisp Inputs:** Sleep Duration (`hours`), Pre-Bed Screen Time (`hours`), and Stress Level (`1–10`).
  - **Trapezoidal & Triangular Membership Functions:** `SHORT / OPTIMAL / LONG`, `SAFE / MODERATE / HARMFUL`, and `LOW / MED / HIGH`.
  - **27-Rule Knowledge Base (`RuleList.tsx`):** Min-Max rule evaluation with centroid-style weighted defuzzification producing a `0–100` sleep score (`POOR`, `OKAY`, `GOOD`).
- **Live Visualizations:** Interactive **Fuzzy Gauge** (`FuzzyGauge.tsx`) and **Inference Graph** (`InferenceGraph.tsx`).
- **Gemini AI Sleep Coach (`geminiService.ts` & `ChatBot.tsx`):**
  - Context-aware conversational sleep coach
  - Instant 1-line actionable tip & 3-step **Rescue Plan** generator
  - Formal technical sleep analysis report (`FinalReport.tsx`) & business strategy view (`BusinessStrategy.tsx`)

## 🚀 Run Locally

**Prerequisites:** Node.js 18+

```bash
# 1. Install dependencies
npm install

# 2. Configure your Gemini API key
cp .env.example .env.local
# Edit .env.local and add your GEMINI_API_KEY

# 3. Start the dev server
npm run dev
```

## 📁 Project Structure

```text
├── App.tsx                       # Fuzzy inference engine & main application state
├── types.ts                      # TypeScript domain models
├── services/
│   └── geminiService.ts          # Gemini API integration (tips, rescue plan, chat, formal report)
└── components/
    ├── FuzzyGauge.tsx            # Real-time sleep score gauge
    ├── InferenceGraph.tsx        # Membership & rule activation visualizer
    ├── RuleList.tsx              # 27-rule fuzzy knowledge base
    ├── ChatBot.tsx               # Context-aware AI sleep coach
    ├── FinalReport.tsx           # Technical report generator
    ├── BusinessStrategy.tsx      # Strategy & deployment view
    └── LandingPoster.tsx         # Intro landing view
```
