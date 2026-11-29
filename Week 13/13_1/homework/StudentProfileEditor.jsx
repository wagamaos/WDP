import React, { useState } from 'react';

const MAJORS = [
  'Computer Engineering',
  'Computer Science',
  'Software Engineering',
  'Information Systems',
  'Electrical Engineering',
  'Data Science'
];

export default function StudentProfileEditor() {
  const [name, setName] = useState('Kim Minho');
  const [studentId, setStudentId] = useState('2024123456');
  const [major, setMajor] = useState('Computer Engineering');
  const [year, setYear] = useState('3');
  const [bio, setBio] = useState('Passionate about building responsive web applications with React and clean CSS.');
  const [photoUrl, setPhotoUrl] = useState('');
  const [skills, setSkills] = useState(['react', 'forms', 'css']);
  const [skillInput, setSkillInput] = useState('');
  const [errors, setErrors] = useState({});
  const [showPreview, setShowPreview] = useState(false);

  const MAX_BIO = 200;

  // Handle photo upload
  function handlePhotoUpload(e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = ev => setPhotoUrl(ev.target.result);
      reader.readAsDataURL(file);
    }
  }

  // Handle skills tags (Enter to add, x to remove)
  function handleAddSkill(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      const trimmed = skillInput.trim().toLowerCase();
      if (trimmed && !skills.includes(trimmed)) {
        setSkills(prev => [...prev, trimmed]);
        setSkillInput('');
      }
    }
  }

  function handleRemoveSkill(skillToRemove) {
    setSkills(prev => prev.filter(s => s !== skillToRemove));
  }

  // Initials generator
  function getInitials(str) {
    if (!str.trim()) return 'ST';
    const parts = str.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return parts[0].slice(0, 2).toUpperCase();
  }

  function validate() {
    const errs = {};
    if (!name.trim()) errs.name = 'Name is required.';
    if (!studentId.trim()) {
      errs.studentId = 'Student ID is required.';
    } else if (!/^\d{10}$/.test(studentId.trim())) {
      errs.studentId = 'Student ID must be exactly 10 digits (e.g. 2024123456).';
    }
    if (!major) errs.major = 'Major is required.';
    if (!year) errs.year = 'Year is required.';
    if (!bio.trim()) {
      errs.bio = 'Bio is required.';
    } else if (bio.length > MAX_BIO) {
      errs.bio = `Bio must be under ${MAX_BIO} characters.`;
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
    setShowPreview(true);
  }

  return (
    <div className="student-profile-editor-layout">
      {/* Left Form */}
      <div className="form-card">
        <h2>Student Profile Editor</h2>
        <p className="subtitle">A full form for a student management system.</p>

        <form onSubmit={handleSubmit} noValidate>
          {/* Name */}
          <div className="form-field">
            <label htmlFor="name-input">Full Name *</label>
            <input
              id="name-input"
              type="text"
              value={name}
              onChange={e => {
                setName(e.target.value);
                if (errors.name) setErrors(p => ({ ...p, name: '' }));
              }}
              placeholder="e.g. Kim Minho"
              className={errors.name ? 'input-error' : ''}
              required
            />
            {errors.name && <p className="err-msg">⚠️ {errors.name}</p>}
          </div>

          {/* Student ID (10 digits) */}
          <div className="form-field">
            <label htmlFor="id-input">Student ID (10 digits) *</label>
            <input
              id="id-input"
              type="text"
              maxLength={10}
              value={studentId}
              onChange={e => {
                const val = e.target.value.replace(/\D/g, '');
                setStudentId(val);
                if (errors.studentId) setErrors(p => ({ ...p, studentId: '' }));
              }}
              placeholder="e.g. 2024123456"
              className={errors.studentId ? 'input-error' : ''}
              required
            />
            {errors.studentId && <p className="err-msg">⚠️ {errors.studentId}</p>}
          </div>

          {/* Major dropdown */}
          <div className="form-field">
            <label htmlFor="major-select">Major (Dropdown) *</label>
            <select
              id="major-select"
              value={major}
              onChange={e => {
                setMajor(e.target.value);
                if (errors.major) setErrors(p => ({ ...p, major: '' }));
              }}
              className={errors.major ? 'input-error' : ''}
            >
              <option value="">— Select Major —</option>
              {MAJORS.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            {errors.major && <p className="err-msg">⚠️ {errors.major}</p>}
          </div>

          {/* Year radio (1-4) */}
          <div className="form-field">
            <label>Year (1-4 radio) *</label>
            <div className="radio-row">
              {['1', '2', '3', '4'].map(y => (
                <label key={y} className={`radio-pill ${year === y ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="student-year"
                    value={y}
                    checked={year === y}
                    onChange={e => {
                      setYear(e.target.value);
                      if (errors.year) setErrors(p => ({ ...p, year: '' }));
                    }}
                  />
                  <span>Year {y}</span>
                </label>
              ))}
            </div>
            {errors.year && <p className="err-msg">⚠️ {errors.year}</p>}
          </div>

          {/* Photo (file + preview) */}
          <div className="form-field">
            <label htmlFor="photo-input">Photo (File Upload)</label>
            <input
              id="photo-input"
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
            />
          </div>

          {/* Bio with live counter */}
          <div className="form-field">
            <div className="label-bar">
              <label htmlFor="bio-text">Bio *</label>
              <span className={`live-counter ${bio.length > 180 ? 'warn' : ''}`}>
                bio: {bio.length} / {MAX_BIO}
              </span>
            </div>
            <textarea
              id="bio-text"
              rows={3}
              maxLength={MAX_BIO}
              value={bio}
              onChange={e => {
                setBio(e.target.value.slice(0, MAX_BIO));
                if (errors.bio) setErrors(p => ({ ...p, bio: '' }));
              }}
              placeholder="Tell us about yourself (under 200 chars)..."
              className={errors.bio ? 'input-error' : ''}
            />
            {errors.bio && <p className="err-msg">⚠️ {errors.bio}</p>}
          </div>

          {/* Stretch: Skills as tags */}
          <div className="form-field">
            <label htmlFor="skills-input">Skills (Press Enter to add tag):</label>
            <input
              id="skills-input"
              type="text"
              value={skillInput}
              onChange={e => setSkillInput(e.target.value)}
              onKeyDown={handleAddSkill}
              placeholder="e.g. react, forms, css..."
            />
            <div className="skills-tags-list">
              {skills.map(s => (
                <span key={s} className="tag-pill">
                  [{s}]
                  <button type="button" onClick={() => handleRemoveSkill(s)}>✕</button>
                </span>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-save">
            Save &amp; Generate Profile Preview
          </button>
        </form>
      </div>

      {/* Right Profile Preview Card (Mockup style) */}
      <div className="preview-container">
        <h3 className="preview-heading">PROFILE PREVIEW</h3>
        <div className="preview-card">
          <div className="preview-avatar">
            {photoUrl ? (
              <img src={photoUrl} alt={name} className="avatar-img" />
            ) : (
              <div className="avatar-initials">{getInitials(name)}</div>
            )}
          </div>
          <div className="preview-body">
            <h4 className="preview-name">{name || 'Your Name'}</h4>
            <p className="preview-meta">
              ID {studentId || '2024XXXXXX'} · Year {year}
            </p>
            <p className="preview-major">{major || 'Select a Major'}</p>
            <p className="preview-bio-count">bio: {bio.length} / {MAX_BIO}</p>
            <p className="preview-bio-text">{bio || 'No bio provided yet.'}</p>
            <div className="preview-skills">
              {skills.map(s => (
                <span key={s} className="preview-skill-tag">[{s}]</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
