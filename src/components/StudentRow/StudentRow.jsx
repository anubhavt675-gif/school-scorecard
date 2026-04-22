import { useState } from 'react';
import './StudentRow.css';

function StudentRow({ student, onScoreChange, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftScore, setDraftScore] = useState(String(student.score));
  const [highlight, setHighlight] = useState(false);

  const isPassing = Number(student.score) >= 40;

  const handleEdit = () => {
    setDraftScore(String(student.score));
    setIsEditing(true);
  };

  const handleSave = () => {
    const val = draftScore === '' ? 0 : Number(draftScore);
    if (val < 0 || val > 100) return;
    onScoreChange(student.id, val);
    setIsEditing(false);
    setHighlight(true);
    setTimeout(() => setHighlight(false), 1000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') { setIsEditing(false); setDraftScore(String(student.score)); }
  };

  return (
    <tr
      className={[
        'student-row',
        highlight ? 'student-row--highlight' : '',
        student.isNew ? 'student-row--new' : '',
      ].join(' ')}
    >
      {/* Name */}
      <td className="student-row__name-cell">
        <div className="student-row__avatar">
          {student.name.charAt(0).toUpperCase()}
        </div>
        <span className="student-row__name-text">{student.name}</span>
      </td>

      {/* Score */}
      <td className="student-row__score-cell">
        {isEditing ? (
          <input
            type="number"
            className="student-row__score-input"
            value={draftScore}
            onChange={(e) => {
              const v = e.target.value;
              if (v === '' || (Number(v) >= 0 && Number(v) <= 100)) setDraftScore(v);
            }}
            onKeyDown={handleKeyDown}
            autoFocus
            min="0"
            max="100"
            aria-label={`Edit score for ${student.name}`}
          />
        ) : (
          <span className="student-row__score-display">{student.score}<small>/100</small></span>
        )}
      </td>

      {/* Status */}
      <td>
        <span className={`student-row__badge ${isPassing ? 'student-row__badge--pass' : 'student-row__badge--fail'}`}>
          {isPassing ? '✅ Pass' : '❌ Fail'}
        </span>
      </td>

      {/* Progress */}
      <td className="student-row__progress-cell">
        <div className="student-row__progress-bar">
          <div
            className={`student-row__progress-fill ${isPassing ? 'student-row__progress-fill--pass' : 'student-row__progress-fill--fail'}`}
            style={{ width: `${Math.min(Number(student.score) || 0, 100)}%` }}
          />
        </div>
        <span className="student-row__progress-label">{student.score || 0}%</span>
      </td>

      {/* Actions */}
      <td className="student-row__actions">
        {isEditing ? (
          <>
            <button
              className="action-btn action-btn--save"
              onClick={handleSave}
              title="Save score"
            >
              💾 Save
            </button>
            <button
              className="action-btn action-btn--cancel"
              onClick={() => { setIsEditing(false); setDraftScore(String(student.score)); }}
              title="Cancel"
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              className="action-btn action-btn--edit"
              onClick={handleEdit}
              title="Edit score"
            >
              ✏️ Edit
            </button>
            <button
              className="action-btn action-btn--delete"
              onClick={() => onDelete(student.id)}
              title="Delete student"
            >
              🗑️
            </button>
          </>
        )}
      </td>
    </tr>
  );
}

export default StudentRow;
