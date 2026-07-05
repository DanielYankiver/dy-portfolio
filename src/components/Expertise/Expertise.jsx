import { motion } from 'framer-motion';
import { expertise } from '../../data/content';
import './Expertise.css';

function Expertise() {
  return (
    <section id="expertise" className="expertise">
      <div className="expertise__inner">
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          Expertise
        </motion.h2>

        <div className="expertise__grid">
          {expertise.map((group, index) => (
            <motion.div
              key={group.title}
              className="expertise-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <h3 className="expertise-card__title">{group.title}</h3>
              <ul className="expertise-card__list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Expertise;
