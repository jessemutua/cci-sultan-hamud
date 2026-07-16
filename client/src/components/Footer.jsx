import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-900 text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="font-serif text-lg text-gold mb-1">CCI Sultan Hamud</h3>
          <p className="text-xs uppercase tracking-wide text-brand-300 mb-2">Jesus Worship Center</p>
          <p className="text-sm text-brand-100">
            A community of believers impacting the world with the gospel of our Lord Jesus
            Christ. A local church under the covering of Christian Church International (CCI).
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-gold">Service Times</h4>
          <ul className="text-sm space-y-1 text-brand-100">
            <li>Sunday School — 7:00am – 9:00am</li>
            <li>First Service — 9:00am – 10:30am</li>
            <li>Second Service — 10:30am onwards</li>
            <li className="text-brand-300 text-xs">(Sunday School & Teens Class run alongside Second Service)</li>
            <li>Tuesday Home Bible Churches (Fellowship) — evening</li>
            <li>Wednesday Midweek Service — evening</li>
            <li>Friday Kesha (Overnight Prayer) — 6:00pm – Midnight</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-gold">Quick Links</h4>
          <ul className="text-sm space-y-1 text-brand-100">
            <li><Link to="/about" className="hover:text-gold">About & Our Covering</Link></li>
            <li><Link to="/events" className="hover:text-gold">Events</Link></li>
            <li><Link to="/ministries" className="hover:text-gold">Ministries</Link></li>
            <li><Link to="/gallery" className="hover:text-gold">Gallery</Link></li>
            <li><Link to="/visit" className="hover:text-gold">Visit & Give</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
            <li><Link to="/admin/login" className="text-brand-300 hover:text-gold">Admin</Link></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-brand-300 py-4 border-t border-brand-800">
        © {year} Christian Church International — Sultan Hamud. Along Mombasa Road.
      </div>
    </footer>
  );
}
