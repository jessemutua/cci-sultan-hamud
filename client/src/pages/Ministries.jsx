import { useEffect, useState } from 'react';
import api from '../api/client';
import MinistryCard from '../components/MinistryCard';

export default function Ministries() {
  const [ministries, setMinistries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/ministries')
      .then((res) => setMinistries(res.data))
      .catch(() => setMinistries([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl font-bold text-brand-900 mb-2">Our Ministries</h1>
      <p className="text-brand-600 mb-8">
        The teams that serve behind the scenes and up front — meet who's involved and what they do.
      </p>

      {loading ? (
        <p className="text-brand-600">Loading ministries…</p>
      ) : ministries.length ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {ministries.map((m) => (
            <MinistryCard key={m._id} ministry={m} />
          ))}
        </div>
      ) : (
        <p className="text-brand-600">Ministries will be listed here soon.</p>
      )}
    </div>
  );
}
