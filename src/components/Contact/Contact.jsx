import { profile } from '../../data/content';
import TermWindow from '../TermWindow/TermWindow';
import './Contact.css';

const LINKS = [
  { label: 'EMAIL', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'GITHUB', value: 'github.com/dyankiver', href: profile.github },
  { label: 'LINKEDIN', value: 'linkedin.com/in/dyankiver', href: profile.linkedin },
  ...(profile.twitter
    ? [{ label: 'TWITTER', value: profile.twitter, href: profile.twitter }]
    : []),
];

function Contact() {
  return (
    <section id="contact" className="section">
      <h2 className="section-heading">sudo make friends</h2>
      <TermWindow title="~/contact — reachable channels">
        <p className="contact__copy">
          Open to new opportunities and interesting projects. Pick a channel:
        </p>
        <ul className="contact__links">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                <span className="contact__label">{link.label}</span>
                <span className="contact__arrow">→</span>
                <span className="contact__value">{link.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </TermWindow>
    </section>
  );
}

export default Contact;
