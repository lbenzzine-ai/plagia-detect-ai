import { useState } from 'react';

function SubmissionPanel({ student, analysis, onAnalysisComplete }) {
  const [submissionText, setSubmissionText] = useState('');
  const [files, setFiles] = useState([]);
  const [inputMode, setInputMode] = useState('file');
  const [explanation, setExplanation] = useState(null);
  const [currentScore, setCurrentScore] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState([]);

  async function analyzeSubmission() {
    if (inputMode === 'file' && files.length === 0) return;
    if (inputMode === 'paste' && !submissionText.trim()) return;
    setLoading(true);
    setProgress([]);
    setExplanation(null);
    setCurrentScore(null);

    try {
      if (inputMode === 'file') {
        for (let i = 0; i < files.length; i++) {
          const file = files[i];
          setProgress(prev => [...prev, { name: file.name, status: 'analyzing' }]);

          const formData = new FormData();
          formData.append('file', file);
          formData.append('similarityScore', analysis.similarityScore);

          const response = await fetch('http://localhost:3001/analyze', {
            method: 'POST',
            body: formData
          });

          const raw = await response.text();
          const data = JSON.parse(raw);

          setProgress(prev => prev.map(p =>
            p.name === file.name
              ? { ...p, status: 'done', score: data.score }
              : p
          ));

          if (i === files.length - 1) {
            setExplanation(data.explanation);
            setCurrentScore(data.score);
          }

          if (onAnalysisComplete) {
            onAnalysisComplete(file.name, data.score, data.explanation);
          }
        }
      } else {
        const response = await fetch('http://localhost:3001/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            submissionText,
            similarityScore: analysis.similarityScore
          })
        });
        const raw = await response.text();
        const data = JSON.parse(raw);
        setExplanation(data.explanation);
        setCurrentScore(data.score);

        if (onAnalysisComplete) {
          onAnalysisComplete('Pasted text', data.score, data.explanation);
        }
      }
    } catch (err) {
      setExplanation('Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="panel">
      <p className="panel-title">Submission · Flagged</p>

      <div className="student-meta">
        <strong>{student.name}</strong> · {student.course}<br />
        {student.assignment} · {student.submittedAt}
      </div>

      {currentScore !== null ? (
        <div className="score">
          <span
            className="score-number"
            style={{ color: currentScore >= 60 ? '#A32D2D' : currentScore >= 40 ? '#BA7517' : '#3B6D11' }}
          >
            {currentScore}
          </span>
          <span className="score-label">AI suspicion score</span>
        </div>
      ) : (
        <div className="score">
          <span className="score-number">{analysis.similarityScore}%</span>
          <span className="score-label">similarity score</span>
        </div>
      )}

      <div className="sources">
        {analysis.sources.map(source => (
          <div key={source.name} className="source-row">
            <span>{source.name}</span>
            <span className="source-pct">{source.match}%</span>
          </div>
        ))}
      </div>

      <div className="input-toggle">
        <button
          className={`toggle-btn ${inputMode === 'file' ? 'active' : ''}`}
          onClick={() => {
            setInputMode('file');
            setSubmissionText('');
            setExplanation(null);
            setCurrentScore(null);
            setProgress([]);
            document.getElementById('file-upload').value = '';
          }}
        >
          Upload PDFs
        </button>
        <button
          className={`toggle-btn ${inputMode === 'paste' ? 'active' : ''}`}
          onClick={() => {
            setInputMode('paste');
            setFiles([]);
            setExplanation(null);
            setCurrentScore(null);
            setProgress([]);
            document.getElementById('file-upload').value = '';
          }}
        >
          Paste Text
        </button>
      </div>

      {inputMode === 'file' ? (
        <div className="upload-area">
          <input
            type="file"
            accept=".pdf"
            id="file-upload"
            multiple
            onChange={e => setFiles(Array.from(e.target.files))}
            style={{ display: 'none' }}
          />
          <label htmlFor="file-upload" className="upload-btn">
            {files.length > 0
              ? `${files.length} file${files.length > 1 ? 's' : ''} selected`
              : 'Upload PDF submissions (select multiple)'}
          </label>
          {files.length > 0 && (
            <div className="file-list">
              {files.map(f => (
                <div key={f.name} className="file-item">
                  <span>{f.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <textarea
          className="submission-input"
          rows={5}
          placeholder="Paste submission text here..."
          value={submissionText}
          onChange={e => setSubmissionText(e.target.value)}
        />
      )}

      {progress.length > 0 && (
        <div className="progress-list">
          {progress.map(p => (
            <div key={p.name} className="progress-item">
              <span className="progress-name">{p.name}</span>
              <span className={`progress-status ${p.status}`}>
                {p.status === 'analyzing' ? 'Analyzing...' : `Score: ${p.score}`}
              </span>
            </div>
          ))}
        </div>
      )}

      <button
        className="analyze-btn"
        onClick={analyzeSubmission}
        disabled={loading || (inputMode === 'file' ? files.length === 0 : !submissionText.trim())}
      >
        {loading ? `Analyzing ${progress.filter(p => p.status === 'done').length}/${files.length}...` : 'Analyze with AI'}
      </button>

      {explanation && (
        <div className="ai-box">
          <div className="ai-label">AI explanation — last analyzed · not a verdict</div>
          <p>{explanation}</p>
        </div>
      )}
    </div>
  );
}

export default SubmissionPanel;