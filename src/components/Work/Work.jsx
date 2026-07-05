import { projects } from '../../data/content';
import TermWindow from '../TermWindow/TermWindow';
import './Work.css';

function ProjectCard({ project }) {
  return (
    <TermWindow title={`~/work/${project.id}`} className="project-card">
      <div className="project-card__header">
        <h3 className="project-card__name">{project.name}</h3>
        <span className="project-card__status">{project.status}</span>
      </div>

      <p className="project-card__description">{project.description}</p>

      <ul className="project-card__tech">
        {project.tech.map((t) => (
          <li key={t}>[{t}]</li>
        ))}
      </ul>

      <div className="project-card__links">
        {project.demoUrl ? (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
            [ LAUNCH ]
          </a>
        ) : (
          <span className="project-card__offline">[ OFFLINE ]</span>
        )}
        {project.repoUrl ? (
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
            [ SOURCE ]
          </a>
        ) : (
          <span className="project-card__offline">[ CLASSIFIED ]</span>
        )}
      </div>
    </TermWindow>
  );
}

function Work() {
  return (
    <section id="work" className="section">
      <h2 className="section-heading">ls ~/work</h2>
      <div className="work__grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Work;
