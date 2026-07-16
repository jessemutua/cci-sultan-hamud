import { useState } from 'react';
import api from '../api/client';

export default function EventCard({ event, allowRsvp = false }) {
  const date = new Date(event.date);
  const dateLabel = date.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const timeLabel = date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', seats: 1 });
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleRsvp(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus('');
    try {
      await api.post(`/events/${event._id}/rsvp`, form);
      setStatus('success');
      setForm({ name: '', phone: '', email: '', seats: 1 });
    } catch (err) {
      setStatus(err.response?.data?.message || 'Could not reserve a seat — please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white rounded-lg shadow border border-brand-100 overflow-hidden flex flex-col">
      {event.imageUrl ? (
        <img src={event.imageUrl} alt={event.title} className="h-44 w-full object-cover" />
      ) : (
        <div className="h-44 w-full bg-brand-100 flex items-center justify-center text-brand-400 font-serif">
          CCI Sultan Hamud
        </div>
      )}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <span className="text-xs uppercase tracking-wide text-gold font-semibold">
          {event.category}
        </span>
        <h3 className="font-serif text-lg font-semibold text-brand-900">{event.title}</h3>
        <p className="text-sm text-brand-700">
          {dateLabel} · {timeLabel}
        </p>
        <p className="text-sm text-brand-600">{event.location}</p>
        {event.description && (
          <p className="text-sm text-brand-800 mt-2 line-clamp-3">{event.description}</p>
        )}

        {allowRsvp && (
          <div className="mt-3 pt-3 border-t border-brand-100">
            {status === 'success' ? (
              <p className="text-green-700 text-sm">Seat reserved — see you there!</p>
            ) : showForm ? (
              <form onSubmit={handleRsvp} className="space-y-2">
                {status && <p className="text-red-600 text-xs">{status}</p>}
                <input
                  placeholder="Full name"
                  className="w-full border border-brand-200 rounded-md px-2 py-1.5 text-sm"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <input
                  placeholder="Phone number"
                  className="w-full border border-brand-200 rounded-md px-2 py-1.5 text-sm"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
                <input
                  type="number"
                  min="1"
                  placeholder="Seats"
                  className="w-full border border-brand-200 rounded-md px-2 py-1.5 text-sm"
                  value={form.seats}
                  onChange={(e) => setForm({ ...form, seats: e.target.value })}
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-brand-900 text-white py-1.5 rounded-md text-sm font-semibold hover:bg-brand-800 disabled:opacity-50"
                >
                  {submitting ? 'Reserving…' : 'Confirm Seat'}
                </button>
              </form>
            ) : (
              <button
                onClick={() => setShowForm(true)}
                className="w-full bg-gold text-brand-900 py-1.5 rounded-md text-sm font-semibold hover:opacity-90"
              >
                Reserve a Seat
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
