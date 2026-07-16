import { useEffect, useState } from 'react';
import api from '../api/client';
import EventCard from '../components/EventCard';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [tab, setTab] = useState('upcoming');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get('/events', { params: { upcomingOnly: tab === 'upcoming' ? 'true' : 'false' } })
      .then((res) => setEvents(res.data))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, [tab]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl font-bold text-brand-900 mb-2">Events</h1>
      <p className="text-brand-600 mb-8">Crusades, services, youth programs, and fellowship gatherings.</p>

      <div className="flex gap-3 mb-8">
        {['upcoming', 'past'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-md text-sm font-semibold capitalize ${
              tab === t ? 'bg-brand-900 text-white' : 'bg-brand-100 text-brand-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-brand-600">Loading events…</p>
      ) : events.length ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {events.map((e) => (
            <EventCard key={e._id} event={e} allowRsvp={tab === 'upcoming'} />
          ))}
        </div>
      ) : (
        <p className="text-brand-600">No {tab} events to show right now.</p>
      )}
    </div>
  );
}
