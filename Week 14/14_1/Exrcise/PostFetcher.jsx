import React, { useState, useEffect } from 'react';

export default function PostFetcher() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPost() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
          signal: controller.signal
        });
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        const data = await res.json();
        setPost(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchPost();

    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading post #1…</p>;
  if (error) return <p role="alert">Error: {error}</p>;

  return (
    <article>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </article>
  );
}
