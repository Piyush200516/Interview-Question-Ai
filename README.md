# 🤖 Interview Question AI

<p align="center">
  <strong>Unleash the Power of GenAI to Tailor Your Interview Preparation & Resume for the Perfect Job Match.</strong>
</p>

<p align="center">
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-v19.2.0-blue.svg?logo=react&logoColor=white" alt="React"></a>
  <img src="https://img.shields.io/badge/Node.js-%3E%3D18.0.0-green.svg?logo=node.js&logoColor=white" alt="Node.js">
  <a href="https://www.sqlite.org/"><img src="https://img.shields.io/badge/Database-SQLite-lightgrey.svg?logo=sqlite&logoColor=white" alt="SQLite"></a>
  <a href="https://www.prisma.io/"><img src="https://img.shields.io/badge/ORM-Prisma-2D3748.svg?logo=prisma&logoColor=white" alt="Prisma"></a>
  <a href="https://deepmind.google/technologies/gemini/"><img src="https://img.shields.io/badge/AI%20Engine-Gemini%202.5%20Flash-orange.svg?logo=google-gemini&logoColor=white" alt="Gemini"></a>
  <img src="https://img.shields.io/badge/License-ISC-blue.svg" alt="License">
  <img src="https://img.shields.io/badge/Status-Active-brightgreen.svg" alt="Project Status">
</p>

---

## 📌 Project Overview

**Interview Question AI** is a state-of-the-art AI-driven career companion designed to bridge the gap between candidates and their dream roles. By leveraging **Google Gemini 2.5 Flash**, the platform cross-analyzes a user's resume, self-description, and target job description to build a custom-tailored, multi-dimensional preparation report. 

It does not just generate plain questions—it uncovers the interviewer's hidden intentions, points out exact skill gaps, builds a step-by-step day-wise study roadmap, and even generates a customized, ATS-friendly PDF resume optimized to pass resume screening stages.

### 🔄 System Architecture & Data Flow

```mermaid
graph TD
    A[User Profile: Resume PDF / Self Description / JD] -->|HTTP POST Request| B(Express API Gateway)
    B -->|Authentication Check| C{JWT Verification}
    C -->|Unauthorized| D[401 Unauthorized Response]
    C -->|Authorized| E[PDF Parser Service]
    E -->|Extract Text| F[AI Orchestration Service]
    F -->|Google GenAI Client| G[Gemini 2.5 Flash Engine]
    G -->|Type-Safe JSON Schema Output| F
    F -->|Insert Record| H[Prisma ORM]
    H -->|Persist Metadata| I[(SQLite DB)]
    F -->|Report Generation & Resume PDF| J[Puppeteer PDF Generator]
    J -->|Binary Stream| K[User Client Download / Report Dashboard]
```

---

## ✨ Core Features

*   🔑 **Secure User Authentication**: Robust register, login, and JWT-authenticated session management featuring a secure JWT blacklist on logout.
*   📄 **Dynamic Resume PDF Parsing**: Direct extraction of plain text from uploaded resume files via server-side PDF stream parsing.
*   🧠 **Deep Match & Gap Analysis**: Returns a quantitative match score showing alignment with the target JD and labels lacking skills by severity (`low`, `medium`, `high`).
*   📝 **Targeted Interview Questions**: Generates dedicated lists of technical and behavioral questions accompanied by *Interviewer Intention* and *Model Answers*.
*   📅 **Day-wise Preparation Roadmaps**: Generates custom schedules structured by day, outlining focus areas and daily actionable tasks.
*   🖨️ **Tailored Resume PDF Generator**: Uses Gemini to rewrite and optimize resumes for ATS compatibility, styling it as professional HTML, and rendering it to PDF with Puppeteer.

---

## 🛠️ Tech Stack

### Frontend
*   **Core**: React 19, React Router v7 (Client-side routing)
*   **Styling**: SCSS (Sass), modular UI styling sheets
*   **Http Client**: Axios with configured base client middleware
*   **Bundler**: Vite

### Backend
*   **Server Framework**: Node.js, Express (Express 5.x)
*   **Database & ORM**: SQLite Database, Prisma ORM
*   **PDF Parsing**: `pdf-parse`
*   **PDF Generation**: Headless Chrome rendering via `Puppeteer`
*   **Validation**: `Zod` (Type validation & Structured LLM responses)

### AI Model
*   **Model Name**: `gemini-2.5-flash` via `@google/genai` SDK
*   **JSON Enforcement**: `responseSchema` mapping utilizing `zod-to-json-schema`

---

## 📁 Project Structure

```text
interview-ai-yt-main/
│
├── Backend/
│   ├── prisma/
│   │   ├── dev.db               # SQLite database file
│   │   └── schema.prisma        # Prisma Database Schema definitions
│   ├── src/
│   │   ├── config/
│   │   │   └── prisma.js        # Prisma client instantiation
│   │   ├── controllers/
│   │   │   ├── auth.controller.js      # User Auth logic
│   │   │   └── interview.controller.js # Report & Resume generation logic
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js      # JWT token guard
│   │   │   └── file.middleware.js      # Multer file upload handler
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   └── interview.routes.js
│   │   ├── services/
│   │   │   └── ai.service.js    # Gemini API & Puppeteer PDF compilation
│   │   ├── utils/
│   │   │   ├── env.js           # Env validation utilities
│   │   │   └── jwt.js           # Token signing and parsing helper
│   │   └── app.js               # Express application initialization
│   ├── .gitignore
│   ├── server.js                # Server listener port runner
│   └── package.json
│
├── Frontend/
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/            # Contexts, hooks, API & pages for Auth
│   │   │   └── interview/       # Contexts, hooks, API, pages & SCSS for Reports
│   │   ├── lib/
│   │   │   └── api.client.js    # Customized Axios instance
│   │   ├── App.jsx              # Routing configurations & context wrapping
│   │   ├── main.jsx             # React DOM injection point
│   │   └── style.scss           # Base styles
│   ├── eslint.config.js
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to set up the project locally on your machine:

### Prerequisites
*   Node.js (v18.x or above recommended)
*   NPM or Yarn
*   A Gemini API Key (obtain from [Google AI Studio](https://aistudio.google.com/))

### 1. Clone the Project
```bash
git clone https://github.com/Piyush200516/Interview-Question-Ai.git
cd Interview-Question-Ai
```

### 2. Configure Backend
Open a terminal in the `Backend` directory:
```bash
cd Backend
npm install
```

Create a `.env` file in the `Backend` directory:
```bash
# Windows users can create it directly in the terminal
copy .enV .env
```
*(Or manually create a file named `.env` and fill it with the values below)*

#### 🔑 Environment Variables Setup
Create `.env` inside `Backend/` directory:
```env
# Database configurations
DATABASE_URL="file:./dev.db"

# Google AI credentials
GOOGLE_GENAI_API_KEY="YOUR_GEMINI_API_KEY"

# Authentication secret
JWT_SECRET="YOUR_RANDOM_LONG_JWT_SECRET_STRING"

# Server Port and Client Origins
PORT=3000
CLIENT_URL="http://localhost:5173"
NODE_ENV="development"
```

Initialize your SQLite database with Prisma:
```bash
# Run database migrations
npm run prisma:migrate

# Generate the client structures
npm run prisma:generate
```

Start the Backend in Development mode:
```bash
npm run dev
```
The server will boot up at `http://localhost:3000`.

---

### 3. Configure Frontend
Open a new terminal window in the `Frontend` directory:
```bash
cd Frontend
npm install
```

Start the Vite Development server:
```bash
npm run dev
```
The client app will launch at `http://localhost:5173`.

---

## 💡 Usage Guide

1. **Authentication**: Register a new user profile on the register page, then sign in.
2. **Dashboard**: Access the main home panel. 
3. **Generate Interview Report**:
   * Paste the Target Job Description.
   * Paste a Self-Description or **Upload your current Resume** (PDF format supported).
   * Click **Generate**.
4. **View Analytics**:
   * Inspect your overall **Match Score**.
   * Go through the prioritized list of **Skill Gaps** with severity indexes.
   * Study the **Technical and Behavioral Questions** with detailed answers and interviewer expectations.
   * Leverage the **Day-wise preparation roadmap** to schedule your study plan.
5. **Resume Optimization**: Click on the generated report and choose **Download Resume PDF** to get a custom resume tailored specifically for that role's ATS requirements.

---

## 🤖 API & AI Integration

The project communicates with the **Google Gemini SDK (`@google/genai`)** using the `gemini-2.5-flash` model. 

To prevent format drift and secure structured output, the application uses **Structured JSON Schema Constraints** by converting `Zod` validation definitions into JSON schemas via `zod-to-json-schema`.

### Zod Schema Definition Example
```javascript
const interviewReportSchema = z.object({
    matchScore: z.number(),
    technicalQuestions: z.array(z.object({
        question: z.string(),
        intention: z.string(),
        answer: z.string()
    })),
    behavioralQuestions: z.array(z.object({
        question: z.string(),
        intention: z.string(),
        answer: z.string()
    })),
    skillGaps: z.array(z.object({
        skill: z.string(),
        severity: z.enum(["low", "medium", "high"])
    })),
    preparationPlan: z.array(z.object({
        day: z.number(),
        focus: z.string(),
        tasks: z.array(z.string())
    })),
    title: z.string()
});
```

---

## 📸 Screenshots Section Placeholders

Add your visual assets to the project (e.g., in `Frontend/public/screenshots/` and update the paths below):

| Dashboard / Report Setup | Match Score & Questions |
|:---:|:---:|
| ![Dashboard Placeholder](https://via.placeholder.com/600x400.png?text=Interview+AI+Dashboard+Setup) | ![Questions Analytics Placeholder](https://via.placeholder.com/600x400.png?text=AI+Interview+Questions+Report) |

| Skill Gap & Actionable Roadmaps | Tailored PDF Resume Generation |
|:---:|:---:|
| ![Roadmap Placeholder](https://via.placeholder.com/600x400.png?text=Day-wise+Preparation+Plan) | ![Resume PDF Output](https://via.placeholder.com/600x400.png?text=ATS-Optimized+Tailored+Resume+PDF) |

---

## 🚀 Future Roadmap

- [ ] **Interactive Voice AI Mock Interviews**: Allow users to speak answers out loud and use speech-to-text to perform dynamic critique.
- [ ] **Real-time Editor**: Tailor and modify the resume directly in a side-by-side split screen prior to PDF generation.
- [ ] **Portfolio Exporter**: Direct synchronization with LinkedIn and GitHub profiles to auto-suggest missing project repositories.
- [ ] **Code Sandboxes**: Interactive coding playgrounds next to generated technical algorithmic problems.

---

## 👥 Contributors

*   **Piyush Mishra** - Creator & Lead Developer - [@Piyush200516](https://github.com/Piyush200516)

---

## 📄 License

This project is licensed under the **ISC License**. Refer to the [package.json](file:///c:/Users/Piyush%20Mishra/Downloads/interview-ai-yt-main/interview-ai-yt-main/Backend/package.json) details for more info.
