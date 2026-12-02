import { Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import VideoDetail from './VideoDetail';
import Header from './Header';

function App() {
  return (
    <div>
      <Header/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/video/:id" element={<VideoDetail />} />
        <Route path="*" element={<p>Page not found.</p>} />
      </Routes>
    </div>
  );
}

export default App;