import React, { useState, useEffect } from 'react';

function Spinner() {
  return (
    <div className="spinner-box" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span>Loading repositories…</span>
    </div>
  );
}

function ErrorMessage({ message }) {
  return (
    <div className="error-box" role="alert">
      <strong>Error:</strong> {message}
    </div>
  );
}

function RepoGrid({ repos }) {
  if (repos.length === 0) {
    return <p className="empty-state">No public repositories found for this user.</p>;
  }

  return (
    <div className="repo-grid">
      {repos.map(repo => (
        <article key={repo.id} className="repo-card">
          <h3>
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
              {repo.name}
            </a>
          </h3>
          <p>{repo.description || 'No description provided.'}</p>
          <div className="repo-meta">
            <span>{repo.language || 'Plain'}</span>
            <span>★ {repo.stargazers_count}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function ProjectList({ username }) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null); // reset before each fetch

    fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos`, {
      signal: controller.signal
    })
      .then(res => {
        if (!res.ok) throw new Error(`${res.status}: ${res.statusText}`);
        return res.json();
      })
      .then(data => {
        setRepos(data);
        setLoading(false);
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort(); // cleanup
  }, [username]);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;
  return <RepoGrid repos={repos} />;
}
