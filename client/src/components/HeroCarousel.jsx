import { useEffect, useState } from 'react';
import api from '../api/client';

// Pulls photos tagged with the "Hero" album from the gallery, so admins control
// what shows in the homepage carousel just by tagging uploads — no code changes.
export default function HeroCarousel() {
  const [photos, setPhotos] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    api
      .get('/photos', { params: { album: 'Hero' } })
      .then((res) => setPhotos(res.data))
      .catch(() => setPhotos([]));
  }, []);

  useEffect(() => {
    if (photos.length < 2) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % photos.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [photos]);

  if (!photos.length) return null;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {photos.map((photo, i) => (
        <img
          key={photo._id}
          src={photo.url}
          alt={photo.caption || 'CCI Sultan Hamud'}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            i === index ? 'opacity-30' : 'opacity-0'
          }`}
        />
      ))}
      {photos.length > 1 && (
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
          {photos.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2 h-2 rounded-full ${i === index ? 'bg-gold' : 'bg-white/50'}`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
