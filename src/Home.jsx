import { useEffect, useState, useRef } from 'react';
import { searchVideos } from './api';
import VideoCard from './VideoCard';
import Hero from './Hero';

function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('ocean');
  const [input, setInput] = useState('ocean');
  const gridRef = useRef(null);

  // Fetch videos whenever the query changes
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

  //Debouncing the input to avoid too many requests
  useEffect(() => {
    const timer = setTimeout(() => setQuery(input), 400);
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

          //test
          console.log('intersect', entry.isIntersecting, entry.intersectionRatio)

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
        <div className="grid" ref={gridRef}>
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