import { useEffect, useState } from 'react';
import { fetchStories } from '../api';
import NewsItem from './NewsItem';

const News = ({ query }) => {
  const [stories, setStories] = useState([]);
  const [page, setPage] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setFailed(false);
    fetchStories({ query, page, signal: controller.signal })
      .then((result) => {
        setStories((previous) => {
          const seen = new Set(previous.map((story) => story.id));
          return [...previous, ...result.stories.filter((story) => !seen.has(story.id))];
        });
        setHasMore(result.hasMore);
        setLoading(false);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setFailed(true);
        setLoading(false);
      });
    return () => controller.abort();
  }, [query, page, attempt]);

  return (
    <main className="container my-3">
      <h1 className="h3">{query ? `Results for “${query}”` : 'Top stories'}</h1>
      <div className="row g-3">
        {stories.map((story) => (
          <div className="col-12 col-md-6 col-lg-4" key={story.id}>
            <NewsItem {...story} />
          </div>
        ))}
      </div>
      <div className="my-3" role="status">
        {loading && 'Loading stories…'}
        {failed && 'Could not load stories. Check your connection and try again.'}
        {!loading && !failed && stories.length === 0 && 'No stories found.'}
      </div>
      {failed && (
        <button type="button" className="btn btn-primary" onClick={() => setAttempt(attempt + 1)}>
          Try again
        </button>
      )}
      {!failed && hasMore && (
        <button type="button" className="btn btn-primary" disabled={loading} onClick={() => setPage(page + 1)}>
          Load more
        </button>
      )}
    </main>
  );
};

export default News;
