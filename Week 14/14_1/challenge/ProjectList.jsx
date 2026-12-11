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
    return <p className="empty-state">No repositories match this language filter.</p>;
  }

  return (
    <div className="repo-grid">
      {repos.map(repo => (
        <a
          key={repo.id}
          className="repo-card"
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${repo.full_name || repo.name} on GitHub`}
        >
          <h3>{repo.name} ↗</h3>
          <p>{repo.description || 'No description provided.'}</p>
          <div className="repo-meta">
            <span>{repo.language || 'Other'}</span>
            <span>⭐ {repo.stargazers_count.toLocaleString()}</span>
          </div>
          <time dateTime={repo.updated_at}>
            Updated {new Date(repo.updated_at).toLocaleDateString()}
          </time>
        </a>
      ))}
    </div>
  );
}

export default function ProjectList({ username }) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [language, setLanguage] = useState('all');

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null); // reset before each fetch
    setRepos([]);
    setLanguage('all');

    fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=10&sort=updated`, {
      signal: controller.signal
    })
      .then(res => {
        if (res.status === 404) throw new Error(`GitHub user "${username}" was not found (404).`);
        if (res.status === 403) throw new Error('GitHub API rate limit reached. Please try again later.');
        if (!res.ok) throw new Error(`GitHub request failed (${res.status}).`);
        return res.json();
      })
      .then(data => {
        if (!Array.isArray(data)) throw new Error('GitHub returned an unexpected repository list.');
        setRepos(data.slice(0, 10));
        setLoading(false);
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Could not load repositories. Check your connection and try again.');
          setLoading(false);
        }
      });

    return () => controller.abort(); // cleanup
  }, [username]);

  const languages = [...new Set(repos.map(repo => repo.language || 'Other'))].sort();
  const visibleRepos = language === 'all'
    ? repos
    : repos.filter(repo => (repo.language || 'Other') === language);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <label className="repo-filter">
        Language
        <select value={language} onChange={event => setLanguage(event.target.value)}>
          <option value="all">All languages</option>
          {languages.map(item => <option value={item} key={item}>{item}</option>)}
        </select>
      </label>
      <RepoGrid repos={visibleRepos} />
    </>
  );
}
