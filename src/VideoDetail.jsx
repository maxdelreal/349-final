import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getVideoById } from './api';

function VideoDetail() {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    getVideoById(id, { signal: controller.signal })
      .then(setVideo)
      .catch(err => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [id]);

  if (loading) return <p>Loading…</p>;
  if (error) return <p>Something went wrong: {error}</p>;
  if (!video) return <p>That clip doesn't exist.</p>;

  return (
    <article className="detail">
      <Link to={`/video/${video.id}`} className="card" onMouseEnter={handleEnter} onMouseLeave={handleLeave}></Link>

      <video
        src={video.videos.large.url}
        poster={video.videos.large.thumbnail}
        controls
        playsInline
      />

      <h2>{video.tags}</h2>
      <p>
        {video.duration}s · {video.videos.large.width}×{video.videos.large.height} · by {video.user}
      </p>
      <a href={video.pageURL} target="_blank" rel="noreferrer">
        View on Pixabay
      </a>
    </article>
  );
}

export default VideoDetail;