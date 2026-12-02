function Hero({ video }) {
  if (!video) return null;

  const clip = video.videos.small;

  return (
    <section className="hero">
      <video
        src={clip.url}
        poster={clip.thumbnail}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="hero-text">
        <h2>{video.tags.split(',')[0]}</h2>
      </div>
    </section>
  );
}

export default Hero;