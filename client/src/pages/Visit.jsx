import { useState } from 'react';
import api from '../api/client';

export default function Visit() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl font-bold text-brand-900 mb-2">Visit & Give</h1>
      <p className="text-brand-600 mb-10">
        Plan your first visit to CCI Sultan Hamud — Jesus Worship Center, or give an offering
        from wherever you are.
      </p>

      <div className="grid md:grid-cols-2 gap-10">
        <BookVisit />
        <Give />
      </div>
    </div>
  );
}

function BookVisit() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', visitDate: '', guests: 1, message: '' });
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus('');
    try {
      await api.post('/visits', form);
      setStatus('success');
      setForm({ name: '', phone: '', email: '', visitDate: '', guests: 1, message: '' });
    } catch (err) {
      setStatus(err.response?.data?.message || 'Something went wrong — please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-brand-50 border border-brand-100 rounded-lg p-6">
      <h2 className="font-serif text-lg font-semibold text-brand-900 mb-1">Book a Visit</h2>
      <p className="text-sm text-brand-600 mb-4">
        Let us know you're coming so we can welcome you properly.
      </p>

      {status === 'success' ? (
        <p className="text-green-700 bg-green-50 border border-green-200 rounded-md p-3 text-sm">
          Thank you — we've received your visit request and look forward to seeing you.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          {status && status !== 'success' && (
            <p className="text-red-600 text-sm">{status}</p>
          )}
          <input
            placeholder="Full name"
            className="w-full border border-brand-200 rounded-md px-3 py-2 text-sm"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            placeholder="Phone number"
            className="w-full border border-brand-200 rounded-md px-3 py-2 text-sm"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email (optional)"
            className="w-full border border-brand-200 rounded-md px-3 py-2 text-sm"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="date"
            className="w-full border border-brand-200 rounded-md px-3 py-2 text-sm"
            value={form.visitDate}
            onChange={(e) => setForm({ ...form, visitDate: e.target.value })}
            required
          />
          <input
            type="number"
            min="1"
            placeholder="Number of guests"
            className="w-full border border-brand-200 rounded-md px-3 py-2 text-sm"
            value={form.guests}
            onChange={(e) => setForm({ ...form, guests: e.target.value })}
          />
          <textarea
            placeholder="Anything you'd like us to know (optional)"
            rows={3}
            className="w-full border border-brand-200 rounded-md px-3 py-2 text-sm"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-brand-900 text-white py-2 rounded-md font-semibold hover:bg-brand-800 disabled:opacity-50"
          >
            {submitting ? 'Submitting…' : 'Book My Visit'}
          </button>
        </form>
      )}
    </div>
  );
}

function Give() {
  return (
    <div className="bg-brand-50 border border-brand-100 rounded-lg p-6">
      <h2 className="font-serif text-lg font-semibold text-brand-900 mb-1">Give an Offering</h2>
      <p className="text-sm text-brand-600 mb-4">
        You can give from anywhere via M-Pesa using the details below.
      </p>

      <div className="bg-white border border-brand-200 rounded-md p-4 space-y-2 text-sm">
        <p className="text-brand-500 italic">
          M-Pesa details to be confirmed — placeholder shown below.
        </p>
        <p><strong>Paybill Number:</strong> <span className="text-brand-400">[Paybill number here]</span></p>
        <p><strong>Account Number:</strong> <span className="text-brand-400">[e.g. your name, or "Offering"]</span></p>
        <p className="text-brand-500">— or —</p>
        <p><strong>Buy Goods / Till Number:</strong> <span className="text-brand-400">[Till number here]</span></p>
        <p><strong>Account Name:</strong> <span className="text-brand-400">CCI Sultan Hamud</span></p>
      </div>

      <p className="text-xs text-brand-500 mt-4">
        Once payment is sent, you're welcome to keep the M-Pesa confirmation message as your
        record. Thank you for sowing into this ministry.
      </p>
    </div>
  );
}
