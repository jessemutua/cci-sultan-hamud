import { useEffect, useState } from 'react';
import api from '../../api/client';
import { useAuth } from '../../context/AuthContext';

export default function AdminDashboard() {
  const { admin, logout } = useAuth();
  const [tab, setTab] = useState('events');

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-2xl font-bold text-brand-900">Admin Dashboard</h1>
          <p className="text-brand-600 text-sm">Signed in as {admin?.displayName || admin?.username}</p>
        </div>
        <button onClick={logout} className="text-sm text-red-600 hover:underline">
          Log out
        </button>
      </div>

      <div className="flex gap-3 mb-8">
        {['events', 'ministries', 'photos', 'visits'].map((t) => (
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

      {tab === 'events' && <EventsManager />}
      {tab === 'ministries' && <MinistriesManager />}
      {tab === 'photos' && <PhotosManager />}
      {tab === 'visits' && <VisitsManager />}
    </div>
  );
}

function EventsManager() {
  const [events, setEvents] = useState([]);
  const [rsvpView, setRsvpView] = useState(null); // { eventId, rsvps, totalSeats }
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: '',
    location: 'CCI Sultan Hamud, Mombasa Road',
    category: 'service',
  });
  const [imageFile, setImageFile] = useState(null);
  const [status, setStatus] = useState('');

  function loadEvents() {
    api.get('/events', { params: { upcomingOnly: 'false' } }).then((res) => setEvents(res.data));
  }

  useEffect(() => {
    loadEvents();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('Saving…');
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([key, value]) => fd.append(key, value));
      if (imageFile) fd.append('image', imageFile);

      await api.post('/events', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setStatus('Event published.');
      setForm({ title: '', description: '', date: '', location: 'CCI Sultan Hamud, Mombasa Road', category: 'service' });
      setImageFile(null);
      loadEvents();
    } catch (err) {
      setStatus(err.response?.data?.message || 'Failed to save event.');
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this event?')) return;
    await api.delete(`/events/${id}`);
    loadEvents();
  }

  async function viewRsvps(id) {
    const { data } = await api.get(`/events/${id}/rsvps`);
    setRsvpView({ eventId: id, ...data });
  }

  return (
    <div className="grid md:grid-cols-2 gap-10">
      <form onSubmit={handleSubmit} className="bg-brand-50 border border-brand-100 rounded-lg p-6 space-y-4">
        <h2 className="font-serif text-lg font-semibold text-brand-900">Add Event</h2>
        {status && <p className="text-sm text-brand-600">{status}</p>}

        <input
          placeholder="Title"
          className="w-full border border-brand-200 rounded-md px-3 py-2"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <textarea
          placeholder="Description"
          className="w-full border border-brand-200 rounded-md px-3 py-2"
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          type="datetime-local"
          className="w-full border border-brand-200 rounded-md px-3 py-2"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          required
        />
        <input
          placeholder="Location"
          className="w-full border border-brand-200 rounded-md px-3 py-2"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />
        <select
          className="w-full border border-brand-200 rounded-md px-3 py-2"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          {['service', 'crusade', 'youth', 'conference', 'fellowship', 'other'].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
          className="w-full text-sm"
        />
        <button type="submit" className="w-full bg-brand-900 text-white py-2 rounded-md font-semibold hover:bg-brand-800">
          Publish Event
        </button>
      </form>

      <div>
        <h2 className="font-serif text-lg font-semibold text-brand-900 mb-4">All Events</h2>
        <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
          {events.map((e) => (
            <div key={e._id} className="bg-white border border-brand-100 rounded-md p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-brand-900">{e.title}</p>
                  <p className="text-xs text-brand-500">{new Date(e.date).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => viewRsvps(e._id)} className="text-brand-600 text-sm hover:underline">
                    Seats
                  </button>
                  <button onClick={() => handleDelete(e._id)} className="text-red-600 text-sm hover:underline">
                    Delete
                  </button>
                </div>
              </div>
              {rsvpView?.eventId === e._id && (
                <div className="mt-3 pt-3 border-t border-brand-100 text-sm">
                  <p className="font-semibold text-brand-800 mb-1">
                    {rsvpView.totalSeats} seat(s) reserved
                  </p>
                  {rsvpView.rsvps.map((r) => (
                    <p key={r._id} className="text-brand-600">
                      {r.name} — {r.phone} ({r.seats} seat{r.seats > 1 ? 's' : ''})
                    </p>
                  ))}
                  {!rsvpView.rsvps.length && <p className="text-brand-500">No reservations yet.</p>}
                </div>
              )}
            </div>
          ))}
          {!events.length && <p className="text-brand-500 text-sm">No events yet.</p>}
        </div>
      </div>
    </div>
  );
}

function MinistriesManager() {
  const [ministries, setMinistries] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', leaderName: '', leaderRole: 'Ministry Lead' });
  const [imageFile, setImageFile] = useState(null);
  const [status, setStatus] = useState('');

  function loadMinistries() {
    api.get('/ministries').then((res) => setMinistries(res.data));
  }

  useEffect(() => {
    loadMinistries();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('Saving…');
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([key, value]) => fd.append(key, value));
      if (imageFile) fd.append('image', imageFile);

      await api.post('/ministries', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setStatus('Ministry added.');
      setForm({ name: '', description: '', leaderName: '', leaderRole: 'Ministry Lead' });
      setImageFile(null);
      loadMinistries();
    } catch (err) {
      setStatus(err.response?.data?.message || 'Failed to save ministry.');
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this ministry?')) return;
    await api.delete(`/ministries/${id}`);
    loadMinistries();
  }

  return (
    <div className="grid md:grid-cols-2 gap-10">
      <form onSubmit={handleSubmit} className="bg-brand-50 border border-brand-100 rounded-lg p-6 space-y-4">
        <h2 className="font-serif text-lg font-semibold text-brand-900">Add Ministry</h2>
        <p className="text-xs text-brand-500 -mt-2">
          After creating a ministry, go to the Photos tab and upload team photos using this
          ministry's exact name as the album — they'll show up on that ministry's page.
        </p>
        {status && <p className="text-sm text-brand-600">{status}</p>}

        <input
          placeholder="Ministry name (e.g. Broadcast Ministry)"
          className="w-full border border-brand-200 rounded-md px-3 py-2"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <textarea
          placeholder="Description — what this ministry does"
          className="w-full border border-brand-200 rounded-md px-3 py-2"
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          placeholder="Leader's name"
          className="w-full border border-brand-200 rounded-md px-3 py-2"
          value={form.leaderName}
          onChange={(e) => setForm({ ...form, leaderName: e.target.value })}
        />
        <input
          placeholder="Leader's title (e.g. Ministry Lead, Coordinator)"
          className="w-full border border-brand-200 rounded-md px-3 py-2"
          value={form.leaderRole}
          onChange={(e) => setForm({ ...form, leaderRole: e.target.value })}
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
          className="w-full text-sm"
        />
        <button type="submit" className="w-full bg-brand-900 text-white py-2 rounded-md font-semibold hover:bg-brand-800">
          Add Ministry
        </button>
      </form>

      <div>
        <h2 className="font-serif text-lg font-semibold text-brand-900 mb-4">All Ministries</h2>
        <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
          {ministries.map((m) => (
            <div key={m._id} className="flex items-center justify-between bg-white border border-brand-100 rounded-md p-3">
              <div>
                <p className="font-semibold text-brand-900">{m.name}</p>
                {m.leaderName && <p className="text-xs text-brand-500">{m.leaderRole}: {m.leaderName}</p>}
              </div>
              <button onClick={() => handleDelete(m._id)} className="text-red-600 text-sm hover:underline">
                Delete
              </button>
            </div>
          ))}
          {!ministries.length && <p className="text-brand-500 text-sm">No ministries yet.</p>}
        </div>
      </div>
    </div>
  );
}

function VisitsManager() {
  const [visits, setVisits] = useState([]);

  function loadVisits() {
    api.get('/visits').then((res) => setVisits(res.data));
  }

  useEffect(() => {
    loadVisits();
  }, []);

  async function updateStatus(id, status) {
    await api.patch(`/visits/${id}`, { status });
    loadVisits();
  }

  async function handleDelete(id) {
    if (!confirm('Delete this visit request?')) return;
    await api.delete(`/visits/${id}`);
    loadVisits();
  }

  return (
    <div>
      <h2 className="font-serif text-lg font-semibold text-brand-900 mb-4">Visit Requests</h2>
      <div className="space-y-3">
        {visits.map((v) => (
          <div key={v._id} className="bg-white border border-brand-100 rounded-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-brand-900">{v.name} · {v.guests} guest(s)</p>
              <p className="text-sm text-brand-600">{v.phone} {v.email ? `· ${v.email}` : ''}</p>
              <p className="text-sm text-brand-500">
                Visiting: {new Date(v.visitDate).toLocaleDateString()}
              </p>
              {v.message && <p className="text-sm text-brand-700 mt-1 italic">"{v.message}"</p>}
            </div>
            <div className="flex items-center gap-2">
              <select
                value={v.status}
                onChange={(e) => updateStatus(v._id, e.target.value)}
                className="border border-brand-200 rounded-md px-2 py-1 text-sm"
              >
                {['new', 'contacted', 'visited'].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button onClick={() => handleDelete(v._id)} className="text-red-600 text-sm hover:underline">
                Delete
              </button>
            </div>
          </div>
        ))}
        {!visits.length && <p className="text-brand-500 text-sm">No visit requests yet.</p>}
      </div>
    </div>
  );
}

function PhotosManager() {
  const [photos, setPhotos] = useState([]);
  const [files, setFiles] = useState([]);
  const [caption, setCaption] = useState('');
  const [album, setAlbum] = useState('General');
  const [status, setStatus] = useState('');

  function loadPhotos() {
    api.get('/photos').then((res) => setPhotos(res.data));
  }

  useEffect(() => {
    loadPhotos();
  }, []);

  async function handleUpload(e) {
    e.preventDefault();
    if (!files.length) return;
    setStatus('Uploading…');
    try {
      const fd = new FormData();
      Array.from(files).forEach((f) => fd.append('images', f));
      fd.append('caption', caption);
      fd.append('album', album);

      await api.post('/photos', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setStatus('Photos uploaded.');
      setFiles([]);
      setCaption('');
      loadPhotos();
    } catch (err) {
      setStatus(err.response?.data?.message || 'Upload failed.');
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this photo?')) return;
    await api.delete(`/photos/${id}`);
    loadPhotos();
  }

  return (
    <div className="grid md:grid-cols-2 gap-10">
      <form onSubmit={handleUpload} className="bg-brand-50 border border-brand-100 rounded-lg p-6 space-y-4">
        <h2 className="font-serif text-lg font-semibold text-brand-900">Upload Photos</h2>
        <p className="text-xs text-brand-500 -mt-2">
          Tip: tag photos with the album name <strong>Hero</strong> to have them appear in the
          sliding carousel on the homepage.
        </p>
        {status && <p className="text-sm text-brand-600">{status}</p>}

        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => setFiles(e.target.files)}
          className="w-full text-sm"
        />
        <input
          placeholder="Album (e.g. Youth Crusade 2026)"
          className="w-full border border-brand-200 rounded-md px-3 py-2"
          value={album}
          onChange={(e) => setAlbum(e.target.value)}
        />
        <input
          placeholder="Caption (optional, applies to all selected)"
          className="w-full border border-brand-200 rounded-md px-3 py-2"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />
        <button type="submit" className="w-full bg-brand-900 text-white py-2 rounded-md font-semibold hover:bg-brand-800">
          Upload
        </button>
      </form>

      <div>
        <h2 className="font-serif text-lg font-semibold text-brand-900 mb-4">All Photos</h2>
        <div className="grid grid-cols-3 gap-2 max-h-[600px] overflow-y-auto pr-2">
          {photos.map((p) => (
            <div key={p._id} className="relative group">
              <img src={p.url} alt={p.caption} className="w-full aspect-square object-cover rounded-md" />
              <button
                onClick={() => handleDelete(p._id)}
                className="absolute top-1 right-1 bg-red-600 text-white text-xs rounded px-1.5 py-0.5 opacity-0 group-hover:opacity-100"
              >
                ✕
              </button>
            </div>
          ))}
          {!photos.length && <p className="text-brand-500 text-sm col-span-3">No photos yet.</p>}
        </div>
      </div>
    </div>
  );
}
