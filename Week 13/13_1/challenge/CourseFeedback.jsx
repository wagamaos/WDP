import React, { useState } from 'react';

const RATING_OPTIONS = [
  { value: '5', label: '⭐⭐⭐⭐⭐ Excellent' },
  { value: '4', label: '⭐⭐⭐⭐ Very Good' },
  { value: '3', label: '⭐⭐⭐ Good' },
];

const TOPICS = ['HTML', 'CSS', 'JavaScript', 'Git', 'React'];

export default function CourseFeedbackForm() {
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [rating, setRating] = useState('');
  const [topics, setTopics] = useState([]);
  const [comments, setComments] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const MAX_COMMENTS = 300;

  function toggleTopic(topic, checked) {
    setTopics(prev => checked ? [...prev, topic] : prev.filter(t => t !== topic));
  }

  // Bonus: Disable submit button while any required field is empty
  const isRequiredEmpty = !name.trim() || !studentId.trim() || !rating;

  function validate() {
    const errs = {};
    if (!name.trim()) errs.name = 'Student Name is required.';
    if (!studentId.trim()) {
      errs.studentId = 'Student ID is required.';
    } else if (!/^\d{8}$/.test(studentId.trim())) {
      errs.studentId = 'Student ID must be exactly 8 digits (e.g., 20261234).';
    }
    if (!rating) errs.rating = 'Please select a rating.';
    if (comments.length > MAX_COMMENTS) {
      errs.comments = `Comments cannot exceed ${MAX_COMMENTS} characters.`;
    }
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  function handleReset() {
    setName('');
    setStudentId('');
    setRating('');
    setTopics([]);
    setComments('');
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="feedback-thank-you">
        <h2>🎉 Thank you, {name}!</h2>
        <p>Your course feedback has been successfully submitted.</p>
        <div className="feedback-summary">
          <p><strong>Student ID:</strong> {studentId}</p>
          <p><strong>Rating:</strong> {rating} Stars</p>
          <p><strong>Topics Covered Well:</strong> {topics.length > 0 ? topics.join(', ') : 'None selected'}</p>
          {comments && <p><strong>Comments:</strong> "{comments}"</p>}
        </div>
        <button type="button" onClick={handleReset} className="btn-again">
          Submit Another Response
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="feedback-form" noValidate>
      {/* Student Name */}
      <div className="form-group">
        <label htmlFor="student-name">
          Student Name <span className="req">*</span>
        </label>
        <input
          id="student-name"
          type="text"
          value={name}
          onChange={e => {
            setName(e.target.value);
            if (errors.name) setErrors(prev => ({ ...prev, name: '' }));
          }}
          placeholder="e.g. Wang Yi Heng"
          className={errors.name ? 'input-error' : ''}
          required
        />
        {errors.name && <p className="error-text">⚠️ {errors.name}</p>}
      </div>

      {/* Student ID */}
      <div className="form-group">
        <label htmlFor="student-id">
          Student ID (8 digits) <span className="req">*</span>
        </label>
        <input
          id="student-id"
          type="text"
          inputMode="numeric"
          maxLength={8}
          value={studentId}
          onChange={e => {
            const val = e.target.value.replace(/\D/g, ''); // keep numbers only
            setStudentId(val);
            if (errors.studentId) setErrors(prev => ({ ...prev, studentId: '' }));
          }}
          placeholder="e.g. 20269947"
          className={errors.studentId ? 'input-error' : ''}
          required
        />
        {errors.studentId && <p className="error-text">⚠️ {errors.studentId}</p>}
      </div>

      {/* Rating (Radio buttons) */}
      <div className="form-group">
        <label>
          Course Rating <span className="req">*</span>
        </label>
        <div className="rating-radio-group">
          {RATING_OPTIONS.map(opt => (
            <label key={opt.value} className={`rating-option ${rating === opt.value ? 'selected' : ''}`}>
              <input
                type="radio"
                name="course-rating"
                value={opt.value}
                checked={rating === opt.value}
                onChange={e => {
                  setRating(e.target.value);
                  if (errors.rating) setErrors(prev => ({ ...prev, rating: '' }));
                }}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
        {errors.rating && <p className="error-text">⚠️ {errors.rating}</p>}
      </div>

      {/* Topics Covered Well (Checkboxes) */}
      <div className="form-group">
        <label>Topics Covered Well (Optional):</label>
        <div className="topics-checkbox-group">
          {TOPICS.map(topic => (
            <label key={topic} className={`topic-label ${topics.includes(topic) ? 'checked' : ''}`}>
              <input
                type="checkbox"
                checked={topics.includes(topic)}
                onChange={e => toggleTopic(topic, e.target.checked)}
              />
              <span>{topic}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Comments (Textarea) */}
      <div className="form-group">
        <div className="label-with-counter">
          <label htmlFor="comments">Comments (Optional):</label>
          <span className={`char-counter ${comments.length > 270 ? 'near-limit' : ''}`}>
            {comments.length} / {MAX_COMMENTS}
          </span>
        </div>
        <textarea
          id="comments"
          value={comments}
          onChange={e => setComments(e.target.value.slice(0, MAX_COMMENTS))}
          rows={4}
          maxLength={MAX_COMMENTS}
          placeholder="Share your thoughts or suggestions for the course..."
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isRequiredEmpty}
        className="btn-submit"
        title={isRequiredEmpty ? 'Please fill in Name, 8-digit ID, and Rating' : 'Submit your feedback'}
      >
        Submit Feedback
      </button>
      {isRequiredEmpty && (
        <p className="hint-disabled">
          ℹ️ Submit is disabled until Student Name, 8-digit Student ID, and Rating are filled.
        </p>
      )}
    </form>
  );
}
