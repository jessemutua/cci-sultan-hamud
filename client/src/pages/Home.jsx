import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import EventCard from '../components/EventCard';
import MinistryCard from '../components/MinistryCard';
import HeroCarousel from '../components/HeroCarousel';

export default function Home() {
  const [events, setEvents] = useState([]);
  const [ministries, setMinistries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/events', { params: { upcomingOnly: 'true' } })
      .then((res) => setEvents(res.data.slice(0, 3)))
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));

    api
      .get('/ministries')
      .then((res) => setMinistries(res.data.slice(0, 4)))
      .catch(() => setMinistries([]));
  }, []);

  return (
    <div>
      <section className="relative bg-gradient-to-b from-brand-900 to-brand-700 text-white overflow-hidden">
        <HeroCarousel />
        <div className="relative z-10 max-w-6xl mx-auto px-4 py-24 text-center">
          <p className="uppercase tracking-widest text-gold text-sm mb-3">
            Christian Church International
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-2">
            CCI Sultan Hamud
          </h1>
          <p className="font-serif text-lg text-gold mb-4">Jesus Worship Center</p>
          <p className="max-w-2xl mx-auto text-brand-100 text-lg">
            A community of believers impacting the world with the gospel of our Lord Jesus
            Christ — along Mombasa Road, Sultan Hamud.
          </p>
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <Link
              to="/events"
              className="bg-gold text-brand-900 font-semibold px-6 py-3 rounded-md hover:opacity-90"
            >
              Upcoming Events
            </Link>
            <Link
              to="/visit"
              className="border border-white/40 px-6 py-3 rounded-md hover:bg-white/10"
            >
              Plan a Visit & Give
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-brand-900 mb-3">Welcome Home</h2>
          <p className="text-brand-700 leading-relaxed">
            Led by Rev. Peter and Pst. Damaris Kilonzo, CCI Sultan Hamud exists to worship God,
            fellowship as family, bring people to Jesus, and disciple them to Christ-like
            maturity — equipping every member for the great commission.
          </p>
          <p className="text-brand-700 leading-relaxed mt-4">
            We are proudly part of the wider Christian Church International (CCI) family, founded
            in 1980 under Archbishop Dr. Henry Mulandi, now spanning hundreds of churches across
            Kenya and beyond.
          </p>
          <Link to="/about" className="inline-block mt-4 text-brand-600 font-semibold hover:text-gold">
            Learn about our church & our covering →
          </Link>
        </div>
        <div className="bg-brand-50 border border-brand-100 rounded-lg p-6">
          <h3 className="font-serif text-lg font-semibold text-brand-900 mb-3">Service Times</h3>
          <ul className="space-y-2 text-brand-700 text-sm">
            <li><strong>Sunday School:</strong> 7:00am – 9:00am</li>
            <li><strong>First Service:</strong> 9:00am – 10:30am</li>
            <li><strong>Second Service:</strong> 10:30am onwards</li>
            <li className="text-brand-500 text-xs">Sunday School (2nd session) & Teens Class run alongside Second Service</li>
            <li><strong>Tuesday Home Bible Churches:</strong> evening (home fellowship)</li>
            <li><strong>Wednesday Midweek Service:</strong> evening</li>
            <li><strong>Friday Kesha (Overnight Prayer):</strong> 6:00pm – Midnight</li>
          </ul>
        </div>
      </section>

      <section className="bg-brand-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-semibold text-brand-900">Upcoming Events</h2>
            <Link to="/events" className="text-brand-600 hover:text-gold text-sm font-semibold">
              View all →
            </Link>
          </div>
          {loading ? (
            <p className="text-brand-600">Loading events…</p>
          ) : events.length ? (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {events.map((e) => (
                <EventCard key={e._id} event={e} allowRsvp />
              ))}
            </div>
          ) : (
            <p className="text-brand-600">No upcoming events posted yet — check back soon.</p>
          )}
        </div>
      </section>

      {ministries.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-semibold text-brand-900">Our Ministries</h2>
            <Link to="/ministries" className="text-brand-600 hover:text-gold text-sm font-semibold">
              View all →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {ministries.map((m) => (
              <MinistryCard key={m._id} ministry={m} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
