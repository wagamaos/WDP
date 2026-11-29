import React, { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    setErrors(p => ({ ...p, [name]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email.trim())) {
      errs.email = 'Enter a valid email address';
    }
    if (!form.message.trim()) errs.message = 'Message is required';

    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  }

  function handleReset() {
    setForm({ name: '', email: '', message: '' });
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="thank-you-box">
        <h3>🎉 Thank you, {form.name}!</h3>
        <p>We have received your message and will be in touch shortly.</p>
        <button type="button" onClick={handleReset} className="btn-reset-form">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      {['name', 'email', 'message'].map(field => (
        <div key={field} className="form-group">
          <label htmlFor={`field-${field}`}>
            {field.charAt(0).toUpperCase() + field.slice(1)}:
          </label>
          {field === 'message' ? (
            <textarea
              id={`field-${field}`}
              name={field}
              value={form[field]}
              onChange={handleChange}
              rows={4}
              placeholder="Your message..."
              className={errors[field] ? 'input-error' : ''}
            />
          ) : (
            <input
              id={`field-${field}`}
              name={field}
              type={field === 'email' ? 'email' : 'text'}
              value={form[field]}
              onChange={handleChange}
              placeholder={`Your ${field}...`}
              className={errors[field] ? 'input-error' : ''}
            />
          )}
          {errors[field] && (
            <p className="error-text" style={{ color: '#dc2626', fontSize: 13, margin: '4px 0 0' }}>
              ⚠️ {errors[field]}
            </p>
          )}
        </div>
      ))}
      <button type="submit" className="btn-submit">
        Send Message
      </button>
    </form>
  );
}
