# TalentMind AI 2.0 🚀

### AI-Powered Intelligent Recruitment & Talent Screening Platform

TalentMind AI is an advanced AI-driven recruitment platform that helps HR teams and recruiters automate candidate screening, resume analysis, ranking, interview generation, talent discovery, and hiring decisions.

Built for hackathons, startups, and enterprise recruitment teams, TalentMind AI combines Generative AI, Resume Intelligence, Candidate Ranking, Hidden Gem Detection, Explainable AI, and Recruiter Assistance into one unified platform.

---

# 🌟 Features

## 1. Job Description Analyzer

Recruiters paste a job description and TalentMind AI extracts:

* Required Skills
* Preferred Skills
* Experience Requirements
* Education Requirements
* Key Responsibilities
* Hiring Priorities

### Example

Input:

```text
Looking for a Backend Developer with Node.js, Express, MongoDB and AWS experience.
```

Output:

```json
{
  "skills": [
    "Node.js",
    "Express",
    "MongoDB",
    "AWS"
  ],
  "experienceYears": 3
}
```

---

## 2. Resume Analyzer

Analyze resumes using AI.

Supported Formats:

* PDF
* DOCX
* PNG
* JPG
* JPEG

Extracts:

* Name
* Email
* Phone
* Skills
* Experience
* Certifications
* Projects
* Summary

---

## 3. Multi Resume Upload

HR can upload multiple resumes simultaneously.

```text
20+ resumes at once
```

Supported:

```text
resume.pdf
resume.docx
resume.png
resume.jpg
```

TalentMind AI automatically:

```text
Upload
↓
Parse
↓
Analyze
↓
Store
↓
Rank
```

---

## 4. OCR Resume Reading

Image resumes are processed using OCR.

Supported:

```text
PNG
JPG
JPEG
```

Extract text from screenshots, scanned resumes, and photographs.

Powered by:

```text
Tesseract OCR
```

---

## 5. Candidate Ranking Engine

Automatically ranks candidates against job requirements.

Scoring Based On:

### Skill Match

70%

### Experience Match

20%

### Projects

10%

Final Score:

```text
0 - 100
```

Example:

```text
Vansh Gupta

Skill Match: 100%
Experience: 4 Years
Projects: 5

Final Score:
94/100
```

---

## 6. Hidden Gem Detection ⭐

Discover high-potential candidates that traditional ATS systems miss.

Detects:

* Strong project portfolios
* Fast learning potential
* Diverse experience
* Transferable skills

Example:

```text
Candidate Score: 78

Hidden Gem:
YES ⭐

Reason:
Excellent projects and strong growth potential.
```

---

## 7. Explainable AI Insights

Every recommendation comes with reasoning.

Example:

```text
Score: 91

Strengths:
✓ Strong Node.js expertise
✓ Backend architecture experience
✓ Relevant project portfolio

Risks:
✗ Limited cloud certifications

Recommendation:
Proceed to Technical Interview
```

---

## 8. AI Recruiter Chat ⭐

Recruiters can ask natural language questions.

Examples:

```text
Who is the best backend candidate?

Why is Vansh ranked #1?

Show candidates with AWS skills.

Compare top 3 candidates.

Which candidate is most suitable for startup culture?
```

Powered by:

```text
Google Gemini AI
```

---

## 9. Candidate Comparison

Compare candidates side-by-side.

Example:

```text
Vansh vs Rahul

Node.js      ✓     ✓
MongoDB      ✓     ✓
AWS          ✓     ✗
Docker       ✓     ✓

Experience   4Y    2Y

Winner:
Vansh
```

---

## 10. Smart Shortlisting

Automatically shortlist top candidates.

Example:

```text
Top 5 Candidates

1. Vansh Gupta
2. Rahul Sharma
3. Priya Singh
4. Aman Gupta
5. Neha Kapoor
```

With AI reasoning.

---

## 11. Team Match Analysis

Find the best team composition.

Example:

```text
Frontend:
Priya

Backend:
Vansh

DevOps:
Rahul

Data:
Karan
```

Useful for startups and project-based hiring.

---

## 12. Interview Question Generator

Generate personalized interview questions.

Based on:

* Resume
* Skills
* Experience
* Job Description

Example:

```text
Explain Node.js Event Loop.

How would you design a scalable REST API?

Describe a MongoDB indexing strategy.
```

---

## 13. Hiring Report Generator

Generate comprehensive hiring reports.

Includes:

* Job Details
* Candidate Rankings
* Hidden Gems
* Interview Questions
* Recommendations

Useful for:

```text
Recruiters
HR Managers
Hiring Teams
```

---

## 14. MongoDB Integration

Stores:

* Candidate Profiles
* Scores
* Rankings
* Insights
* Recommendations

Database:

```text
MongoDB Atlas
```

---

# 🏗️ Project Architecture

```text
TalentMind AI
│
├── frontend
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── services
│   ├── gemini.js
│   ├── mongo.js
│   ├── jdAnalyzer.js
│   ├── resumeAnalyzer.js
│   ├── rankingEngine.js
│   ├── hiddenGemDetector.js
│   ├── interviewGenerator.js
│   ├── candidateCompare.js
│   ├── candidateInsights.js
│   ├── chatRecruiter.js
│   ├── smartShortlist.js
│   ├── reportGenerator.js
│   ├── teamMatchAnalyzer.js
│   └── fileParser.js
│
├── server.js
├── package.json
└── .env
```

---

# 🧠 AI Models

Primary AI Engine:

```text
Google Gemini
```

Supported Fallback Models:

```text
Gemini 2 Flash Lite
Gemini 2 Flash
Gemini 2.5 Flash
Gemini 2.5 Flash Lite
Gemini 2.5 Pro
Gemini 3 Flash
Gemini 3.1 Pro
Gemini 3.1 Flash Lite
Gemini 3.5 Flash
```

Automatic model fallback supported.

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/your-repo/talentmind-ai.git

cd talentmind-ai
```

---

## Install Dependencies

```bash
npm install
```

---

## Required Packages

```bash
npm install express
npm install cors
npm install dotenv
npm install multer
npm install mongoose

npm install pdf-parse
npm install mammoth
npm install tesseract.js

npm install @google/generative-ai
```

---

# 🔐 Environment Variables

Create `.env`

```env
PORT=5000

GEMINI_API_KEY=YOUR_GEMINI_KEY

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

---

# ▶️ Run Project

```bash
node server.js
```

Server:

```text
http://localhost:5000
```

---

# 📡 API Endpoints

### Analyze JD

```http
POST /analyze-jd
```

---

### Upload Resumes

```http
POST /upload-resumes
```

---

### Rank Candidates

```http
POST /rank-candidates
```

---

### Generate Interview

```http
POST /generate-interview
```

---

### Hidden Gem Detection

```http
POST /hidden-gem
```

---

### Candidate Insights

```http
POST /candidate-insights
```

---

### AI Recruiter Chat

```http
POST /ask-ai
```

---

### Candidate Comparison

```http
POST /compare-candidates
```

---

### Team Analysis

```http
POST /team-analysis
```

---

### Smart Shortlist

```http
POST /shortlist
```

---

### Generate Report

```http
POST /generate-report
```

---

# 🎯 Hackathon Value Proposition

### Problem

Recruiters spend hours manually screening resumes.

### Solution

TalentMind AI automates:

* Resume Screening
* Candidate Ranking
* Talent Discovery
* Interview Preparation
* Hiring Recommendations

### Impact

```text
90% Faster Screening

80% Reduction in Manual Effort

Better Talent Discovery

Fair and Explainable Hiring
```

---

# 👨‍💻 Developed By

**Vansh Gupta**

TalentMind AI — Intelligent Recruitment Platform Powered by Generative AI 🚀
