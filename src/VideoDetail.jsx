import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getVideoById, searchVideos} from './api';
import VideoCard from './VideoCard';

function VideoDetail() {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    window.scrollTo(0, 0);

    getVideoById(id, { signal: controller.signal })
      .then(setVideo)
      .catch(err => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [id]);

  // pull related clips using this video's first tag
  // pull related clips, ranked by how many tags they share
useEffect(() => {
  if (!video) return;
  const controller = new AbortController();

  const myTags = video.tags.split(',').map(t => t.trim().toLowerCase());
  const topTags = myTags.slice(0, 5);

  Promise.all(
    topTags.slice(0, 3).map(tag =>
      searchVideos(tag, { signal: controller.signal, perPage: 20 }).catch(() => [])
    )
  ).then(pages => {
    // pool every candidate, de-duplicated by id
    const pool = new Map();
    pages.flat().forEach(v => {
      if (v.id !== video.id) pool.set(v.id, v);
    });

    // score by exact tag overlap, keep the best six
    const best = [...pool.values()]
      .map(v => {
        const theirTags = v.tags.split(',').map(t => t.trim().toLowerCase());
        return { video: v, score: topTags.filter(t => theirTags.includes(t)).length };
      })
      .filter(entry => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map(entry => entry.video);

    setSimilar(best);
  }).catch(() => {});

  return () => controller.abort();
}, [video]);

  if (loading) return <p>Loading…</p>;
  if (error) return <p>Something went wrong: {error}</p>;
  if (!video) return <p>That clip doesn't exist.</p>;

  return (
    <>
      <article className="detail">
        <Link to="/" className="back-link">← Back to grid</Link>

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

      {similar.length > 0 && (
        <section className="similar">
          <div className="divider">
            <h2>Similar</h2>
          </div>
          <div className="grid">
            {similar.map(v => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default VideoDetail;