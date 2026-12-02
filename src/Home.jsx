import { useEffect, useState } from 'react';
import { searchVideos } from './api';
import VideoCard from './VideoCard';
import Hero from './Hero';

function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    searchVideos('ocean', { signal: controller.signal })
      .then(setVideos)
      .catch(err => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading…</p>;
  if (error) return <p>Something went wrong: {error}</p>;

  return (
  <>
    <Hero video={videos[0]} />
    <div className="divider">
      <h2>More clips</h2>
    </div>

    <div className="grid">
      {videos.map(video => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  </>
  );
}

export default Home;