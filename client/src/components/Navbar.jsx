import { NavLink } from 'react-router-dom';
import { useState } from 'react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About & Our Covering' },
  { to: '/events', label: 'Events' },
  { to: '/ministries', label: 'Ministries' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/visit', label: 'Visit & Give' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-brand-900 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <NavLink to="/" className="leading-tight">
          <span className="font-serif text-lg font-semibold tracking-wide block">
            CCI <span className="text-gold">Sultan Hamud</span>
          </span>
          <span className="text-[10px] uppercase tracking-widest text-brand-300 block">
            Jesus Worship Center
          </span>
        </NavLink>

        <nav className="hidden md:flex gap-6 text-sm">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `hover:text-gold transition-colors ${isActive ? 'text-gold' : 'text-white'}`
              }
              end={l.to === '/'}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          className="md:hidden text-2xl leading-none"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <nav className="md:hidden bg-brand-800 px-4 pb-4 flex flex-col gap-3 text-sm">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => (isActive ? 'text-gold' : 'text-white')}
              end={l.to === '/'}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
