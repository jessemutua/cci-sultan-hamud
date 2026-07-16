import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/client';
import PhotoGrid from '../components/PhotoGrid';

export default function MinistryDetail() {
  const { id } = useParams();
  const [ministry, setMinistry] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/ministries/${id}`)
      .then((res) => {
        setMinistry(res.data);
        // Team photos are tagged in the Photos manager with the ministry's exact
        // name as the album, so they surface here automatically.
        return api.get('/photos', { params: { album: res.data.name } });
      })
      .then((res) => setPhotos(res.data))
      .catch(() => setMinistry(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="max-w-4xl mx-auto px-4 py-16 text-brand-600">Loading…</div>;

  if (!ministry) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <p className="text-brand-600">Ministry not found.</p>
        <Link to="/ministries" className="text-brand-600 hover:text-gold font-semibold">← Back to Ministries</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <Link to="/ministries" className="text-sm text-brand-600 hover:text-gold font-semibold">
        ← Back to Ministries
      </Link>

      <div className="mt-4 rounded-lg overflow-hidden border border-brand-100">
        {ministry.imageUrl ? (
          <img src={ministry.imageUrl} alt={ministry.name} className="w-full h-64 object-cover" />
        ) : (
          <div className="w-full h-64 bg-brand-100 flex items-center justify-center text-brand-400 font-serif">
            CCI Sultan Hamud
          </div>
        )}
      </div>

      <h1 className="font-serif text-3xl font-bold text-brand-900 mt-6">{ministry.name}</h1>
      {ministry.leaderName && (
        <p className="text-gold uppercase tracking-wide text-sm mt-1">
          {ministry.leaderRole}: {ministry.leaderName}
        </p>
      )}
      {ministry.description && (
        <p className="text-brand-700 leading-relaxed mt-4">{ministry.description}</p>
      )}

      <h2 className="font-serif text-xl font-semibold text-brand-900 mt-10 mb-4">Team Photos</h2>
      <PhotoGrid photos={photos} />
    </div>
  );
}
