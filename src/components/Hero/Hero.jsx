import { motion } from 'framer-motion';
import { profile } from '../../data/content';
import './Hero.css';

function Hero() {
  return (
    <section id="top" className="hero">
      <motion.div
        className="hero__content"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <p className="hero__eyebrow">Hi, I'm</p>
        <h1 className="hero__name">{profile.name}</h1>
        <p className="hero__tagline">{profile.title}</p>
        <p className="hero__summary">{profile.summary}</p>
        <a href="#work" className="hero__cta">
          View My Work
        </a>
      </motion.div>
    </section>
  );
}

export default Hero;
