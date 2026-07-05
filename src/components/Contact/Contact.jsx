import { motion } from 'framer-motion';
import { profile } from '../../data/content';
import './Contact.css';

const LINKS = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'GitHub', value: 'github.com/dyankiver', href: profile.github },
  { label: 'LinkedIn', value: 'linkedin.com/in/dyankiver', href: profile.linkedin },
  // TODO: add Twitter/X link to profile.twitter in src/data/content.js to show it here
  ...(profile.twitter
    ? [{ label: 'Twitter', value: profile.twitter, href: profile.twitter }]
    : []),
];

function Contact() {
  return (
    <section id="contact" className="contact">
      <motion.div
        className="contact__inner"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-heading">Let's Build Something</h2>
        <p className="contact__copy">
          Open to new opportunities and interesting projects. Reach out below.
        </p>

        <ul className="contact__links">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                <span className="contact__label">{link.label}</span>
                <span className="contact__value">{link.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}

export default Contact;
