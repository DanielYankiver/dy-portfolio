import Invader from '../Invader/Invader';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__fleet" aria-hidden="true">
        <Invader size={20} />
        <Invader size={20} />
        <Invader size={24} className="footer__invader--amber" />
        <Invader size={20} />
        <Invader size={20} />
      </div>
      <p>
        DY-OS v2.0 — © {new Date().getFullYear()} DANIEL YANKIVER — SYSTEM
        NOMINAL<span className="footer__cursor">█</span>
      </p>
    </footer>
  );
}

export default Footer;
