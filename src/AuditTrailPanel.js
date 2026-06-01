import { useState } from 'react';

function AuditTrailPanel({ trail, onAddNote }) {
  const [note, setNote] = useState('');

  function handleSave() {
    if (!note.trim()) return;
    onAddNote(note.trim());
    setNote('');
  }

  return (
    <div className="panel">
      <p className="panel-title">Audit Trail · Decision Log</p>

      <div className="trail-list">
        {trail?.map((entry, index) => (
          <div
            key={index}
            className={`trail-entry ${entry.actor === 'AI' ? 'trail-ai' : 'trail-human'}`}
          >
            <div className="trail-meta">
              <span className="trail-time">{entry.time}</span>
              <span className={`trail-actor ${entry.actor === 'AI' ? 'actor-ai' : 'actor-human'}`}>
                {entry.actor === 'AI' ? 'AI' : entry.actor}
              </span>
            </div>
            <p className="trail-text">{entry.text}</p>
          </div>
        ))}
      </div>

      <div className="trail-add">
        <div className="form-group">
          <label>Add Note <span className="human-label">· Human-authored</span></label>
          <textarea
            className="note-area"
            rows={3}
            placeholder="Document your reasoning here — this will be timestamped and saved to the case record..."
            value={note}
            onChange={e => setNote(e.target.value)}
          />
        </div>

        <div className="trail-actions">
          <button
            className="analyze-btn"
            onClick={handleSave}
            disabled={!note.trim()}
          >
            Save Note
          </button>
          <button
            className="escalate-btn"
            onClick={() => onAddNote('Case escalated to Academic Integrity Committee for formal review.')}
          >
            Escalate to Committee
          </button>
        </div>
      </div>

      <div className="privacy-note">
        All entries are timestamped and tamper-evident. AI entries are labeled.
        Human entries require login. Exportable for appeals.
      </div>
    </div>
  );
}

export default AuditTrailPanel;