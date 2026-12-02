import { useEffect, useState } from 'react';
import { searchVideos } from './api';
import VideoCard from './VideoCard';
import Hero from './Hero';

function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('ocean');
  const [input, setInput] = useState('ocean');

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    searchVideos(query, { signal: controller.signal })
      .then(setVideos)
      .catch(err => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [query]);

  useEffect(() => {
    const timer = setTimeout(() => setQuery(input), 400);
    return () => clearTimeout(timer);
  }, [input]);

  return (
  <>
    <input
      className="search"
      type="text"
      value={input}
      onChange={e => setInput(e.target.value)}
      placeholder="Search clips…"
    />

    {loading && <p>Loading…</p>}
    {error && <p>Something went wrong: {error}</p>}

    {!loading && !error && (
      <>
        <Hero video={videos[0]} />
        <div className="grid">
          {videos.map(video => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </>
    )}
  </>
  );
}

export default Home