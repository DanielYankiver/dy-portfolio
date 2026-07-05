import { motion } from 'framer-motion';
import { experience } from '../../data/content';
import './Experience.css';

function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="experience__inner">
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          Experience
        </motion.h2>

        <ol className="timeline">
          {experience.map((entry, index) => (
            <motion.li
              key={`${entry.company}-${entry.period}`}
              className="timeline__item"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <div className="timeline__dot" />
              <div className="timeline__content">
                <p className="timeline__period">{entry.period}</p>
                <h3 className="timeline__role">{entry.role}</h3>
                <p className="timeline__company">
                  {entry.company}
                  {entry.location ? ` · ${entry.location}` : ''}
                </p>
                <p className="timeline__description">{entry.description}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Experience;
