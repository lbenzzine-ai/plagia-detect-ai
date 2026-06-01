import { useState } from 'react';
import SubmissionPanel from './SubmissionPanel';
import WritingProfilePanel from './WritingProfilePanel';
import AuditTrailPanel from './AuditTrailPanel';
import './App.css';

function generateCaseId() {
  const year = new Date().getFullYear();
  const num = Math.floor(Math.random() * 9000) + 1000;
  return `${year}-${num}`;
}

function App() {
  const [caseData, setCaseData] = useState(null);
  const [auditTrail, setAuditTrail] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [driftIndicators] = useState([
    { label: "Sentence length", delta: 0 },
    { label: "Vocab complexity", delta: 0 },
    { label: "Passive voice use", delta: 0 },
    { label: "Citation pattern", delta: 0 }
  ]);

  const [form, setForm] = useState({
    studentName: '',
    course: '',
    assignment: ''
  });

  function openCase() {
    if (!form.studentName || !form.course || !form.assignment) return;
    const newCase = {
      id: generateCaseId(),
      studentName: form.studentName,
      course: form.course,
      assignment: form.assignment,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'long', day: 'numeric', year: 'numeric'
      })
    };
    setCaseData(newCase);
    setAuditTrail([{
      time: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
        ' · ' + new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      actor: 'AI',
      text: `Case #${newCase.id} opened for ${newCase.studentName} · ${newCase.course} · ${newCase.assignment}`
    }]);
  }

  function addAuditEntry(actor, text) {
    const now = new Date();
    const time = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
      ' · ' + now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    setAuditTrail(prev => [...prev, { time, actor, text }]);
  }

  function addSubmission(label, score) {
    setSubmissions(prev => [...prev, { label, score }]);
  }

  function onAnalysisComplete(filename, score, explanation) {
    const label = filename.replace('.pdf', '').replace(/_/g, ' ');
    addSubmission(label, score);
    addAuditEntry('AI', `Analyzed "${filename}". Suspicion score: ${score}/100. ${explanation.slice(0, 80)}...`);
  }

  const footer = (
    <footer className="privacy-bar">
      Student data is processed solely for academic integrity review and is never stored, sold, or used for model training.
      All AI outputs are advisory only — final decisions remain with qualified academic staff.
      Compliant with FERPA · GDPR · institutional data policies.
    </footer>
  );

  if (!caseData) {
    return (
      <div className="app-shell">
        <header className="dash-header">
          <h1>Academic Integrity Dashboard</h1>
          <span className="case-id">No active case</span>
        </header>
        <div className="case-form-wrap">
          <div className="case-form">
            <h2>Open New Case</h2>
            <p className="case-form-sub">Enter the student and assignment details to begin.</p>

            <div className="form-group">
              <label>Student Name</label>
              <input
                type="text"
                placeholder="e.g. Jordan Mitchell"
                value={form.studentName}
                onChange={e => setForm({ ...form, studentName: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Course</label>
              <input
                type="text"
                placeholder="e.g. LGST 2201"
                value={form.course}
                onChange={e => setForm({ ...form, course: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Assignment</label>
              <input
                type="text"
                placeholder="e.g. Essay 3 — Attorney-Client Privilege"
                value={form.assignment}
                onChange={e => setForm({ ...form, assignment: e.target.value })}
              />
            </div>

            <button
              className="analyze-btn"
              onClick={openCase}
              disabled={!form.studentName || !form.course || !form.assignment}
            >
              Open Case
            </button>
          </div>
        </div>
        {footer}
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="dash-header">
        <h1>Academic Integrity Dashboard</h1>
        <span className="case-id">Case #{caseData.id} · {caseData.studentName}</span>
      </header>
      <main className="dash-grid">
        <SubmissionPanel
          student={{
            name: caseData.studentName,
            course: caseData.course,
            assignment: caseData.assignment,
            submittedAt: caseData.createdAt
          }}
          analysis={{ similarityScore: null, sources: [] }}
          onAnalysisComplete={onAnalysisComplete}
        />
        <WritingProfilePanel
          profile={{ submissions, driftIndicators }}
        />
        <AuditTrailPanel
          trail={auditTrail}
          onAddNote={text => addAuditEntry('Dr. Hollis', text)}
        />
      </main>
      {footer}
    </div>
  );
}

export default App;