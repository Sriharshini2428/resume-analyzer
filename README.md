# 🚀 AI Resume Ranking System

A browser-based, client-side liquid glass application that evaluates and ranks candidate resumes against a Job Description using mathematically sound TF-IDF (Term Frequency - Inverse Document Frequency) keyword scoring.

---

## 🎯 The Problem

In modern recruiting, standard Applicant Tracking Systems (ATS) handle massive volumes of incoming applications by relying on naive keyword counting. This leads to several significant flaws:

- **Keyword Stuffing**: Candidates "hack" the ATS by arbitrarily throwing words into a resume, sometimes in hidden white text.
- **Lost Context**: True skill rarity is ignored. For example, knowing "HTML" (a highly common skill) gives candidates the same ranking boost as knowing a rare, specialized technology like "Kafka".
- **Relative Ranking**: Many ATS platforms rank candidates *against each other* within the pool, failing to identify if an applicant is *actually an absolute fit* for the required job parameters.

## 💡 The Approach

To solve these algorithmic flaws, this application incorporates a **TF-IDF Pipeline** natively mapped through JavaScript dictionaries. Rather than merely looking for boolean matches, the system evaluates:

### 1. Tokenization & Lexical Analysis
Instead of passing through raw, noisy text headers or soft skills, resumes and JDs go through rigid sanitization. Text is transformed and cross-referenced against a strict `TECH_DICTIONARY` containing over 100+ known programming languages, cloud providers, and databases to extract *only relevant technical tokens*.

### 2. Term Frequency (TF)
The system calculates strict hashes for how many times the candidate mentions specialized technologies queried within the Job Description.

### 3. Inverse Document Frequency (IDF)
This generates a rarity multiplier. If 90% of applicants mention `JavaScript`, the impact of that keyword decreases. Conversely, if only one applicant possesses `Kubernetes` experience, their score is exponentially multiplied for holding a rare, sought-after skill. 

### 4. Absolute Metric Calculation
The algorithm determines the highest theoretical score available (a "Perfect Candidate"). Each candidate's cumulative `TF * IDF * JD_Frequency` score is isolated against this theoretical max—generating a true 0-100% **JD Match Score** which reflects absolute relevance rather than relative dominance.

---

## ✨ Key Features

- **Zero Backend Architecture**: All mathematical processing and file ingestion executes purely within your browser context to guarantee data privacy.
- **Multi-Format Ingestion**: Native dropzone capability securely parsing text from `.pdf`, `.docx`, and `.txt` arrays. 
- **Liquid Glass Interface**: A premium "Liquid Glass" dark-theme dashboard. Provides fluid CSS animations, gradient score trackers, and responsive UI from scratch without bloated design frameworks.
- **Intelligent Feedback Analysis**: Generates dynamic feedback pills, calculating highest-leverage missing metrics and suggesting exactly what technologies the candidate should acquire to bolster their score.
- **Algorithm Explorer (DSA)**: Includes an interactive visualizer detailing exactly how Hash Maps are bridged together, providing candidate-by-candidate breakdowns of the localized TF-IDF mechanics.

---

## 🛠️ Technology Stack

- **Frontend Application Core**: Vanilla HTML5, CSS3, JavaScript (ES6+).
- **Text Parsers**:
  - `pdf.js` (Mozilla) - For internal buffer analysis of `.pdf` documents.
  - `mammoth.js` - For `.docx` decompression and raw text extraction.

---

## 🚀 How to Run Locally

Because the application spins up background Web Workers (for document processing), executing files directly from the local filesystem (`file://`) protocol will immediately trigger strict Cross-Origin Resource Sharing (CORS) exceptions in modern browsers. 

**Using a local development server to run this application is strictly required.**

### Pre-requisites
Make sure you have cloned the repository to your local system:
```bash
git clone https://github.com/divinerealmk9l0p2-netizen/Resume_ranking_system.git
cd Resume_ranking_system
```

### Option 1: Using VS Code + Live Server (Recommended)
1. Open the project folder (`Resume_ranking_system`) in Visual Studio Code.
2. Navigate to extensions and install **"Live Server"** (by Ritwick Dey).
3. Open `index.html` in your workspace.
4. Right-click anywhere in the code window and click **"Open with Live Server"**.
5. The application will immediately launch in your browser (typically targeting `http://127.0.0.1:5500`).

### Option 2: Using Node.js (NPX)
If you have Node.js and NPM environments configured natively:
1. Open your terminal natively within the cloned project directory.
2. Execute the zero-install server command:
   ```bash
   npx serve .
   ```
3. Navigate to the generated Local URL (often `http://localhost:3000`) in your web browser.

### Option 3: Using Python
A minimalist approach for users with an active Python installation:
1. Open your terminal within the project directory.
2. Initiate Python's built-in HTTP server bindings:
   ```bash
   python -m http.server 8000
   ```
   *(For older Python 2.x versions, utilize `python -m SimpleHTTPServer 8000` instead)*
3. Navigate to `http://localhost:8000` via your web browser to initialize the application pipeline.

---

## 📂 File Context Breakdown

- `index.html` : Main HTML DOM containing structural templates, grid arrangements, and imported script libraries.
- `style.css` : Handles comprehensive Liquid Glass aesthetic engines, localized micro-interactions, modal behaviors, and typography styling.
- `script.js` : Hosts application state controllers, upload processing logic, algorithmic TF-IDF rankings, and candidate statistics.
