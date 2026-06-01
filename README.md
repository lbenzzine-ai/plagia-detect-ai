# Academic Integrity Dashboard
### FDE Portfolio Project · EdTech Vertical · Phase 1 Complete

---

## What This Is ?

A working proof-of-concept for an academic integrity platform built around a specific customer problem: **Dr. Karen Hollis, Director of Academic Integrity at a mid-size university, spends more time explaining what her tools can't do than what they can.**

Existing tools like Turnitin give instructors a number — a similarity score — without context, without guidance, and without an audit trail that holds up in an appeal. This dashboard is designed to change that.

> *"Six months after rollout, a faculty member tells me they handled a case themselves — without calling me — because the tool walked them through it."*
> — Dr. Hollis, defining success

---

## Screenshots

### 1. Case Creation
The instructor opens a case before any analysis begins. The system generates a unique case ID and initializes the audit trail.

![Case form empty](public/screenshots/01-case-form-empty.png)

![Case form filled](public/screenshots/02-case-form-filled.png)

---

### 2. Dashboard — Awaiting Analysis
Three panels load clean. The chart is empty. The audit trail shows one entry: case opened. Everything else builds from here.

![Dashboard empty](public/screenshots/03-dashboard-empty.png)

---

### 3. Live Analysis in Progress
The instructor uploads 5 PDFs. The dashboard processes them sequentially. The chart grows in real time. The progress list shows each file as it's analyzed. The audit trail logs every AI action automatically.

![Dashboard analyzing](public/screenshots/04-dashboard-analyzing.png)

---

### 4. Analysis Complete
All 5 submissions analyzed. Essay 3 spikes to 75 — a clear statistical outlier against a baseline of 15–25. The chart tells the story at a glance. The AI explanation in the left panel provides the substance Dr. Hollis needs to justify escalation.

![Dashboard complete](public/screenshots/05-dashboard-complete.png)

---

### 5. Submission Panel Detail
The AI explanation panel — labeled "not a verdict" — flags specific signals: style inconsistencies, vocabulary drift, uncited legal doctrine. The audit trail on the right distinguishes AI entries (blue) from human entries (green).

![Submission panel detail](public/screenshots/06-submission-panel.png)

---

## The Core Design Principle: AI Assists, Humans Decide

Every feature in this product is built around a clear boundary:

| The AI does | The Human does |
|---|---|
| Analyzes submission text for style anomalies | Opens the case |
| Generates a plain-English explanation of signals | Reviews the AI explanation |
| Assigns a suspicion score 0–100 | Decides whether to escalate |
| Logs every action with a timestamp | Adds case notes and signs off |
| Flags statistical drift across submissions | Makes the final determination |

The AI never accuses a student. Every output is labeled as advisory. Every consequential decision belongs to a qualified human.

---

## What It Does

**Case Creation**
The instructor opens a case by entering the student name, course, and assignment. The system generates a unique case ID and timestamps the opening in the audit trail.

**Multi-File PDF Upload**
Upload multiple student submissions at once. The dashboard processes them sequentially — each PDF is parsed, analyzed by Claude, and added to the writing profile chart in real time.

**AI Explanation Panel**
For each submission, Claude analyzes the text and returns a plain-English explanation of why it may be suspicious — style inconsistencies, vocabulary drift, uncited paraphrasing. Not a verdict. Signals for instructor review.

**Longitudinal Writing Profile**
A dynamic chart plots suspicion scores across all of a student's submissions over time. Statistical outliers are highlighted. This is the view that makes a case in an appeal — one anomalous submission against a baseline of consistent work.

**Audit Trail**
Every action is logged — AI analysis, instructor notes, escalation decisions. AI entries and human entries are visually distinguished. The trail is designed to be exported for committee review.

**Privacy by Design**
Student data is processed solely for academic integrity review. Never stored permanently, never used for model training. FERPA and GDPR compliant framing built into every screen.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Chart.js |
| Backend | Node.js, Express |
| AI | Anthropic Claude (claude-sonnet-4-20250514) |
| PDF Parsing | pdf2json |
| File Handling | multer |

---

## Running Locally

**Prerequisites:** Node 18+, Anthropic API key

**1. Clone the repo**
```bash
git clone https://github.com/yourusername/academic-integrity-demo
cd academic-integrity-demo
```

**2. Install frontend dependencies**
```bash
npm install
```

**3. Install server dependencies**
```bash
cd server
npm install
cd ..
```

**4. Add your API key**

Create a `.env` file in the project root:
```
REACT_APP_ANTHROPIC_KEY=your_key_here
```

**5. Start the server**
```bash
cd server
node index.js
```

**6. Start the frontend**

In a separate terminal from the project root:
```bash
npm start
```

Open `http://localhost:3000`

---

## Demo Dataset

Five sample essays are included in `public/demo-essays/` representing a complete student case arc:

| File | Assignment | Profile | Expected Score |
|---|---|---|---|
| Jordan_Essay1_LegalStudies.pdf | Intro to Legal Studies | Genuine student voice | ~15 |
| Jordan_Essay2_ContractLaw.pdf | Contract Law Basics | Original with light paraphrasing | ~25 |
| Jordan_Midterm_Constitutional.pdf | Constitutional Rights | One lifted paragraph | ~35 |
| Jordan_Essay3_AttorneyPrivilege.pdf | Attorney-Client Privilege | Heavy plagiarism + AI-generated paragraph | ~75 |
| Jordan_Essay4_FourthAmendment.pdf | Fourth Amendment | Back to student voice after warning | ~20 |

Upload all five to see the full story on the chart — a stable baseline, a spike on Essay 3, and recovery on Essay 4.

---

## Roadmap · Open Issues

The following features are scoped and ready for Phase 2 development:

- **[Feature] Cloud document storage** — Upload analyzed PDFs to S3/Cloudinary, store retrieval URLs in the case record for appeal reference
- **[Feature] One-click case summary PDF** — AI-generated formal case summary with links to original submissions, ready for committee review
- **[Feature] Dynamic drift indicators** — Update style drift bars in real time based on AI analysis rather than static placeholders
- **[Feature] Audit trail export** — Export the full timestamped decision log as a formatted PDF or CSV
- **[Feature] Multi-student case list** — Case management view showing all open cases, status, and assigned reviewer
- **[Enhancement] LMS SSO integration** — SAML 2.0 / LTI support for Canvas and Blackboard single sign-on
- **[Enhancement] PII anonymization** — Strip or hash student identifiers before sending text to the AI API
- **[Enhancement] Confidence calibration** — Show AI confidence intervals alongside suspicion scores

---

## Why This Project

This is Phase 1 of an FDE portfolio built around the EdTech / academic integrity vertical. The goal was to start with the customer — not the code — and build something that demonstrates the full FDE skill loop:

1. **Customer dossier** — Who is Dr. Hollis, what does she need, how does she buy
2. **Technical design** — Data model, API surface, AI/human boundary
3. **Working demo** — Something a prospect can touch and a committee can evaluate

Phase 2 will extend this into a full technical design document covering integration architecture, LMS data model, and enterprise deployment considerations.

---

*Built with React, Express, and Claude · FDE Portfolio 2026*
