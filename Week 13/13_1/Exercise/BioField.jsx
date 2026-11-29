import React, { useState } from 'react';

export default function BioField() {
  const [bio, setBio] = useState('');
  const MAX = 200;
  const remaining = MAX - bio.length;
  const isLimitReached = bio.length >= MAX;

  return (
    <div className="bio-field-container">
      <label htmlFor="bio-input">Your Bio (Max {MAX} chars):</label>
      <textarea
        id="bio-input"
        value={bio}
        onChange={e => setBio(e.target.value.slice(0, MAX))}
        rows={4}
        maxLength={MAX}
        disabled={isLimitReached}
        placeholder={isLimitReached ? "Character limit reached!" : "Tell us about yourself..."}
      />
      <div className="bio-footer">
        <p style={{ color: remaining < 20 ? '#dc2626' : '#64748b', fontSize: 13, fontWeight: remaining < 20 ? '700' : '500' }}>
          {bio.length} / {MAX} {isLimitReached && '(Limit reached - textarea disabled)'}
        </p>
        {isLimitReached && (
          <button type="button" className="btn-reset" onClick={() => setBio('')}>
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
