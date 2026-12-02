import { useEffect, useState, useRef } from 'react';
import { searchVideos } from './api';
import VideoCard from './VideoCard';
import Hero from './Hero';
import SearchBox from './SearchBox';

function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('ocean');
  const [input, setInput] = useState('ocean');
  const [page, setPage] = useState(1);
  const gridRef = useRef(null);

  // Fetch videos whenever the query changes
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    searchVideos(query, { signal: controller.signal, page })
      .then(results => {
        setVideos(prev => (page === 1 ? results : [...prev, ...results]));
      })
      .catch(err => {
        if (err.name !== 'AbortError') setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [query, page]);

  //Debouncing the input to avoid too many requests
  useEffect(() => {
    const timer = setTimeout(() => {setPage(1); setQuery(input)}, 400);
    return () => clearTimeout(timer);
  }, [input]);

  //mobile autoplay that pauses when the video is not in viewI 
  useEffect(() => {
    if (window.matchMedia('(hover: hover)').matches) return;
    if (!gridRef.current) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const el = entry.target.querySelector('video');
          if (!el) return;

          if (entry.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
          el.currentTime = 0;
        }
      });
    },
    { threshold: 0.5 }
  );

  gridRef.current.querySelectorAll('.card').forEach(card => {
    observer.observe(card);
  });

  return () => observer.disconnect();
  }, [videos, loading]);

  const hero = videos[26] ?? videos[videos.length - 1];
  const visible = videos.filter(video => video.id !== hero?.id);
  const gridVideos = visible.slice(0, visible.length - (visible.length % 3));


  return (
    <>
      <SearchBox value={input} onChange={setInput} />

      {loading && videos.length === 0 && <p>Loading…</p>}
      {error && <p>Something went wrong: {error}</p>}

      {videos.length > 0 && (
        <>
          <Hero video={hero} />

          <div className="divider">
            <h2>More clips</h2>
          </div>

          <div className="grid" ref={gridRef}>
            {gridVideos.map(video => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>

          <div className="more">
            <button
              className="btn-load"
              onClick={() => setPage(p => p + 1)}
              disabled={loading}
            >
              {loading ? 'Loading…' : 'Load More'}
            </button>
          </div>
        </>
      )}
    </>
  );
}

export default Home