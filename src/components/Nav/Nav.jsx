import { useEffect, useState } from 'react';
import './Nav.css';

const LINKS = [
  { label: './work', href: '#work' },
  { label: './expertise', href: '#expertise' },
  { label: './experience', href: '#experience' },
  { label: './contact', href: '#contact' },
  { label: './intro', href: '#/intro' },
];

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now.toLocaleTimeString('en-US', { hour12: false });
}

function Nav() {
  const clock = useClock();

  return (
    <header className="nav">
      <nav className="nav__inner">
        <a href="#top" className="nav__brand">
          DY-OS<span className="nav__version">//v2.0</span>
        </a>
        <ul className="nav__links">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <span className="nav__clock">{clock}</span>
      </nav>
    </header>
  );
}

export default Nav;
