const KEY = import.meta.env.VITE_PIXABAY_KEY;

export async function searchVideos(query, { signal, perPage = 50, page = 1 } = {}) {
  const url = `https://pixabay.com/api/videos/?key=${KEY}&q=${encodeURIComponent(query)}&per_page=${perPage}&page=${page}`;

  const res = await fetch(url, { signal });

  if (!res.ok) {
    throw new Error(`Pixabay returned ${res.status}`);
  }

  const data = await res.json();
  return data.hits;
}

export async function getVideoById(id, { signal } = {}) {
  const url = `https://pixabay.com/api/videos/?key=${KEY}&id=${id}`;

  const res = await fetch(url, { signal });

  if (!res.ok) {
    throw new Error(`Pixabay returned ${res.status}`);
  }

  const data = await res.json();
  return data.hits[0] ?? null;
}
