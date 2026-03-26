# Walkthrough: Score Redesign & How it Works Modal

## Changes Made

### 1. Absolute Scoring (no more auto-100%)
Scoring now normalizes against a **theoretical maximum** (what a perfect JD-matching resume would score) instead of the batch's top raw score.

```
theoreticalMax = Σ JD_Freq(keyword)² × IDF(keyword)
FinalScore = (rawScore / theoreticalMax) × 100
```

This means scores reflect true JD alignment — a resume scoring 65% genuinely matches 65% of the job by weighted keyword coverage.

### 2. "How it Works" Modal
Moved all methodology content (pipeline steps, formulas, output explanation) out of the DSA Visualizer into a **standalone modal** triggered by a new **"How it Works"** button in the app header.

![App Header with How it Works button](app_header_buttons_1774498862789.png)

The modal contains three sections:

````carousel
![Scoring Pipeline — 5 steps with connecting lines](how_it_works_modal_top_1774498881467.png)
<!-- slide -->
![Formula cards with theoretical max and final JD match score](how_it_works_formulas_1774498892051.png)
<!-- slide -->
![Understanding the Output — JD Match, Keywords, Ranking](how_it_works_output_explanation_1774498904833.png)
````

### 3. Keyword Coverage Metric
Result cards now show **two metrics** for each candidate:
- **JD Match %** — the weighted TF-IDF score
- **Keywords (X/Y)** — simple keyword coverage count with percentage

### 4. DSA Modal Cleanup
Removed methodology section from DSA modal, kept only:
- JD Hash Map
- Candidate TF-IDF table
- Worked Example (now shows theoretical max instead of batch max)

## Files Changed
- [index.html](file:///d:/Projects/Demo/index.html) — header actions, How it Works modal, trimmed DSA modal
- [script.js](file:///d:/Projects/Demo/script.js) — theoreticalMax scoring, modal handlers, coverage metric
- [style.css](file:///d:/Projects/Demo/style.css) — header-actions, result-metrics, coverage, output-explain-grid

## Verification
Tested in browser via http-server. All modal interactions (open/close), pipeline steps, formulas, and layout verified visually.
