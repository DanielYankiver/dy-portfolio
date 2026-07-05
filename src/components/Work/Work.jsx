import { motion } from 'framer-motion';
import { projects } from '../../data/content';
import './Work.css';

function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: 'easeOut' }}
    >
      <div className="project-card__header">
        <h3 className="project-card__name">{project.name}</h3>
        <span className="project-card__status">{project.status}</span>
      </div>

      <p className="project-card__description">{project.description}</p>

      <ul className="project-card__tech">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <div className="project-card__links">
        {project.demoUrl ? (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
            Live Demo →
          </a>
        ) : (
          <span className="project-card__placeholder">Live Demo [TODO]</span>
        )}
        {project.repoUrl ? (
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
            Source →
          </a>
        ) : (
          <span className="project-card__placeholder">Source [Private]</span>
        )}
      </div>
    </motion.article>
  );
}

function Work() {
  return (
    <section id="work" className="work">
      <div className="work__inner">
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          Featured Work
        </motion.h2>

        <div className="work__grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Work;
