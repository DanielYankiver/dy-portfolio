import { experience } from '../../data/content';
import TermWindow from '../TermWindow/TermWindow';
import './Experience.css';

function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="section-heading">tail -f ~/experience.log</h2>
      <TermWindow title="~/experience.log">
        <ol className="log">
          {experience.map((entry) => (
            <li key={`${entry.company}-${entry.period}`} className="log__entry">
              <p className="log__period">[{entry.period}]</p>
              <h3 className="log__role">
                {entry.role}
                <span className="log__company">
                  {' '}@ {entry.company}
                  {entry.location ? ` · ${entry.location}` : ''}
                </span>
              </h3>
              <p className="log__description">{entry.description}</p>
            </li>
          ))}
        </ol>
      </TermWindow>
    </section>
  );
}

export default Experience;
