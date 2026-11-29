import React, { useState } from 'react';

const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python'];

export default function SkillPicker() {
  const [selected, setSelected] = useState([]);

  function toggle(skill, checked) {
    setSelected(prev => checked ? [...prev, skill] : prev.filter(s => s !== skill));
  }

  const isOverLimit = selected.length > 3;

  return (
    <div className="skill-picker-container">
      <div className="skill-header">
        <p className="counter-text">
          Selected: <strong>{selected.length} / 3</strong>
        </p>
        {isOverLimit && (
          <p className="warning-text" style={{ color: '#dc2626', fontWeight: '700' }}>
            ⚠️ Please select at most 3 skills.
          </p>
        )}
      </div>

      <div className="skills-grid">
        {SKILLS.map(skill => {
          const isChecked = selected.includes(skill);
          return (
            <label
              key={skill}
              className={`skill-checkbox-label ${isChecked ? 'active' : ''}`}
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={e => toggle(skill, e.target.checked)}
              />
              <span>{skill}</span>
            </label>
          );
        })}
      </div>

      <div className="selected-summary">
        <strong>Currently selected:</strong>{' '}
        {selected.length > 0 ? selected.join(', ') : 'None'}
      </div>
    </div>
  );
}
