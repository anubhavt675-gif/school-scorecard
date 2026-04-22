import { useState } from 'react';
import './AddStudentForm.css';

function validate(name, score) {
  const errors = {};
  if (!name.trim()) errors.name = 'Student name is required.';
  else if (name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';

  if (score === '') errors.score = 'Score is required.';
  else if (isNaN(Number(score))) errors.score = 'Score must be a number.';
  else if (Number(score) < 0 || Number(score) > 100) errors.score = 'Score must be between 0 and 100.';

  return errors;
}

function AddStudentForm({ onAddStudent }) {
  const [name, setName]     = useState('');
  const [score, setScore]   = useState('');
  const [errors, setErrors] = useState({});
  const [shake, setShake]   = useState(false);
  const [touched, setTouched] = useState({ name: false, score: false });

  const isDisabled = name.trim() === '' || score === '';

  const handleBlur = (field) => setTouched((t) => ({ ...t, [field]: true }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(name, score);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setTouched({ name: true, score: true });
      setShake(true);
      setTimeout(() => setShake(false), 600);
      return;
    }

    onAddStudent({ name: name.trim(), score: Number(score) });
    setName('');
    setScore('');
    setErrors({});
    setTouched({ name: false, score: false });
  };

  // Live validation only after field is touched
  const liveErrors = touched.name || touched.score ? validate(name, score) : {};

  return (
    <div className={`card add-form ${shake ? 'add-form--shake' : ''}`}>
      <div className="add-form__header">
        <span className="add-form__header-icon">➕</span>
        <h2 className="add-form__title">Add New Student</h2>
      </div>

      <form className="add-form__body" onSubmit={handleSubmit} noValidate>
        {/* Name Field */}
        <div className="add-form__group">
          <label htmlFor="studentName" className="add-form__label">Student Name</label>
          <input
            id="studentName"
            type="text"
            className={`add-form__input ${liveErrors.name ? 'add-form__input--error' : touched.name && !liveErrors.name ? 'add-form__input--valid' : ''}`}
            placeholder="e.g. Anubhav Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => handleBlur('name')}
            maxLength={50}
            autoComplete="off"
          />
          {liveErrors.name && (
            <span className="add-form__error">⚠ {liveErrors.name}</span>
          )}
        </div>

        {/* Score Field */}
        <div className="add-form__group">
          <label htmlFor="studentScore" className="add-form__label">Score (0 – 100)</label>
          <input
            id="studentScore"
            type="number"
            className={`add-form__input ${liveErrors.score ? 'add-form__input--error' : touched.score && !liveErrors.score ? 'add-form__input--valid' : ''}`}
            placeholder="e.g. 75"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            onBlur={() => handleBlur('score')}
            min="0"
            max="100"
          />
          {liveErrors.score && (
            <span className="add-form__error">⚠ {liveErrors.score}</span>
          )}
        </div>

        {/* Submit */}
        <div className="add-form__submit-wrap">
          <button
            type="submit"
            id="addStudentBtn"
            className={`add-form__btn ${isDisabled ? 'add-form__btn--disabled' : ''}`}
            disabled={isDisabled}
            title={isDisabled ? 'Fill in both fields to add a student' : 'Add student'}
          >
            <span>Add Student</span>
            <span className="add-form__btn-icon">→</span>
          </button>
          {isDisabled && (
            <span className="add-form__hint">Fill in both fields to enable.</span>
          )}
        </div>
      </form>
    </div>
  );
}

export default AddStudentForm;
