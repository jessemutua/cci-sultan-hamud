import { useEffect, useState } from 'react';
import api from '../api/client';
import PhotoGrid from '../components/PhotoGrid';

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/photos')
      .then((res) => setPhotos(res.data))
      .catch(() => setPhotos([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl font-bold text-brand-900 mb-2">Gallery</h1>
      <p className="text-brand-600 mb-8">Moments from our services, crusades, and fellowship.</p>

      {loading ? <p className="text-brand-600">Loading photos…</p> : <PhotoGrid photos={photos} />}
    </div>
  );
}
