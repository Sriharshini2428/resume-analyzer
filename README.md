# AI Resume Ranking System

  A smart, browser-based resume screening tool that ranks candidates against job descriptions using intelligent keyword matching and TF-IDF scoring.


## 🎯 The Problem

In modern recruiting, hiring managers and recruiters are often overwhelmed by the sheer volume of resumes submitted for a single role. Manual screening is incredibly time-consuming, prone to human bias, and inefficient. While standard Applicant Tracking Systems (ATS) exist, many rely on simplistic keyword counting, allowing candidates to "keyword stuff" their resumes to artificially inflate their ranking without necessarily demonstrating the required depth of experience or rare skills.

## 💡 The Approach

To solve this, the **AI Resume Ranking System** employs a mathematically sound approach using the **TF-IDF (Term Frequency-Inverse Document Frequency)** algorithm. 

Instead of just checking if a word exists, the system evaluates:
1. **Term Frequency (TF):** How often does the candidate mention specific, required technologies from the Job Description?
2. **Inverse Document Frequency (IDF):** How "rare" is this skill across all applicants? If every candidate knows HTML, knowing HTML shouldn't result in a massive score boost. However, if only one candidate knows a highly requested skill like "Kafka," they are heavily rewarded.
3. **Whitelist Filtering:** The system tokenizes the text against a curated `TECH_DICTIONARY` to ensure it only grades relevant technical proficiencies, ignoring fluff words.

By comparing the candidate's vector against a "Perfect Candidate" theoretical vector, it provides an absolute 0–100% **JD Match Score** that reflects true technical alignment.

## ✨ Key Features

- **Multi-format Support**: Seamlessly extract text directly from `.pdf`, `.docx`, and `.txt` files in the browser.
- **Intelligent Scoring**: Calculates an absolute JD Match Percentage using advanced TF-IDF math.
- **Algorithm Visualizer (DSA)**: An interactive animated modal breaking down Hash Maps, Term Frequencies, and the raw math behind the scoring process.
- **Liquid Glass UI**: A beautiful, premium glassmorphic dark-theme interface built completely with Vanilla CSS and JS.

## 🛠️ Technology Stack

- **Frontend Core**: Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Text Extraction**: `pdf.js` (PDF parsing), `mammoth.js` (Word doc parsing)
- **Deployment**: 100% Browser-based Static Application

## 🚀 How to Run Locally

Since the application processes files and uses Web Workers (for PDF.js), it is highly recommended to run it using a local development server rather than just double-clicking `index.html` to avoid browser cross-origin (CORS) security restrictions.

### Option 1: Using VS Code Live Server (Recommended)
1. Clone the repository: `git clone https://github.com/divinerealmk9l0p2-netizen/Resume_ranking_system.git`
2. Open the project folder in VS Code.
3. Install the **Live Server** extension.
4. Right-click on `index.html` and select **"Open with Live Server"**.

### Option 2: Using Python (Mac/Linux/Windows)
1. Open your terminal/command prompt.
2. Navigate to the project directory: `cd path/to/Resume_ranking_system`
3. Run the Python HTTP server:
   - For Python 3: `python -m http.server 8000`
   - For Python 2: `python -m SimpleHTTPServer 8000`
4. Open your web browser and navigate to `http://localhost:8000/`.

### Option 3: Using Node.js
If you have Node installed via npm:
1. Open your terminal in the project directory.
2. Run `npx serve .`
3. Open the Local URL provided in your browser.

