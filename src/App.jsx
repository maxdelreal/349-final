import { useEffect } from "react";
import { searchVideos } from "./api";

function App() {
  useEffect(() => {
    searchVideos('ocean')
      .then(videos => console.log(videos))
      .catch(err => console.error('fetch failed:', err));
  }, []);

  return <h1>FirstView</h1>;
}

export default App;