import React, { useState, useEffect } from 'react';

export default function GitHubProfile() {
  const [username, setUsername] = useState('muxiddin19');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const trimmed = username.trim();
    if (!trimmed) {
      setUser(null);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    // 500ms debounce so it doesn't fire on every keystroke
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`https://api.github.com/users/${encodeURIComponent(trimmed)}`);
        if (res.status === 404) {
          throw new Error('User not found (404)');
        }
        if (!res.ok) {
          throw new Error(`GitHub API error (${res.status})`);
        }
        const data = await res.json();
        setUser(data);
      } catch (err) {
        setUser(null);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer); // cleanup timer on next change or unmount
  }, [username]);

  return (
    <div className="github-profile-card">
      <h2>GitHub User Lookup</h2>
      <input
        value={username}
        onChange={e => setUsername(e.target.value)}
        placeholder="Type a GitHub username…"
      />

      {loading && <p className="loading">⏳ Searching GitHub…</p>}
      {error && <p className="error">⚠️ {error}</p>}

      {user && !loading && !error && (
        <div className="profile-details">
          <img src={user.avatar_url} alt={user.name || user.login} className="avatar" />
          <div className="info">
            <h3>{user.name || user.login}</h3>
            <p className="bio">{user.bio || 'No bio available'}</p>
            <p className="repos">📦 Public Repos: <strong>{user.public_repos}</strong></p>
          </div>
        </div>
      )}
    </div>
  );
}
