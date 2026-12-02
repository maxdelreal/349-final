import { Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import VideoDetail from './VideoDetail';

function App() {
  return (
    <div>
      <header>
        <Link to="/"><h1>FirstView</h1></Link>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/video/:id" element={<VideoDetail />} />
        <Route path="*" element={<p>Page not found.</p>} />
      </Routes>
    </div>
  );
}

export default App;