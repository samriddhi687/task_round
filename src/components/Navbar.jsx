
import { Link, NavLink } from 'react-router-dom';
import { Code2, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ['Home', '/'],
    ['Learn', '/resources'],
    ['Find a Mentor', '/mentors'],
    ['Dashboard', '/dashboard'],
  ];

  return (
    <nav className="bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-purple-800">
          <Code2 size={28} />
          HerTech Hub
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path}
              className={({ isActive }) =>
                isActive ? 'text-purple-700 font-semibold' : 'text-stone-600 hover:text-purple-700'
              }>
              {label}
            </NavLink>
          ))}
          <Link to="/onboarding" className="bg-purple-700 text-white px-5 py-3 rounded-xl hover:bg-purple-800">
            Get Started
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden flex flex-col gap-4 px-6 pb-6">
          {links.map(([label, path]) => (
            <Link key={path} to={path} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link to="/onboarding" onClick={() => setOpen(false)}>Get Started</Link>
        </div>
      )}
    </nav>
  );
}
