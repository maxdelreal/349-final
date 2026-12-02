import { useRef } from 'react';
import { Link } from 'react-router-dom';

function VideoCard({ video }) {
  const videoRef = useRef(null);

  const handleEnter = () => {
    videoRef.current?.play().catch(() => {});
  };

  const handleLeave = () => {
    const el = videoRef.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
  };

  const preview = video.videos.tiny;
  const title = video.tags.split(',').slice(0, 3).join(', ');

  return (
    <Link
      to={`/video/${video.id}`}
      className="card"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <video
        ref={videoRef}
        src={preview.url}
        poster={preview.thumbnail}
        muted
        loop
        playsInline
        preload="none"
      />
      <div className="card-info">
        <h3>{title}</h3>
        <span>{video.duration}s · {video.user}</span>
      </div>
    </Link>
  );
}

export default VideoCard;