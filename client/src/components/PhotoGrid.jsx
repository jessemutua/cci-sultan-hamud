import { useState } from 'react';

export default function PhotoGrid({ photos }) {
  const [active, setActive] = useState(null);

  if (!photos.length) {
    return <p className="text-brand-600 text-center py-12">No photos yet — check back soon.</p>;
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {photos.map((photo) => (
          <button
            key={photo._id}
            onClick={() => setActive(photo)}
            className="aspect-square overflow-hidden rounded-md bg-brand-100"
          >
            <img
              src={photo.url}
              alt={photo.caption || 'CCI Sultan Hamud'}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setActive(null)}
        >
          <div className="max-w-3xl w-full">
            <img src={active.url} alt={active.caption} className="w-full rounded-lg" />
            {active.caption && <p className="text-white text-center mt-3">{active.caption}</p>}
          </div>
        </div>
      )}
    </>
  );
}
