import { expertise } from '../../data/content';
import TermWindow from '../TermWindow/TermWindow';
import './Expertise.css';

function Expertise() {
  return (
    <section id="expertise" className="section">
      <h2 className="section-heading">cat ~/expertise</h2>
      <div className="expertise__grid">
        {expertise.map((group) => (
          <TermWindow
            key={group.title}
            title={`${group.title.toLowerCase().replace(/\s+/g, '_')}.cfg`}
          >
            <h3 className="expertise__title">## {group.title}</h3>
            <ul className="expertise__list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </TermWindow>
        ))}
      </div>
    </section>
  );
}

export default Expertise;
