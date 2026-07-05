import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <p>
        DY-OS v2.0 — © {new Date().getFullYear()} DANIEL YANKIVER — SYSTEM
        NOMINAL<span className="footer__cursor">█</span>
      </p>
    </footer>
  );
}

export default Footer;
