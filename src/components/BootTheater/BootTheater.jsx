import { useState } from 'react';
import Boot from '../Boot/Boot';
import Invader from '../Invader/Invader';
import './BootTheater.css';

const CRAWL = [
  `It is a period of creative rebellion. DANIEL YANKIVER, senior iOS engineer
   and former filmmaker, ships native apps used daily by 4,000+ field
   technicians across the galaxy.`,
  `Armed with Swift, ARKit, and the Claude API, he builds at the intersection
   of craft and scale — driving $15M+ in quarterly impact from a terminal
   deep in Woodstock, GA.`,
  `Now he broadcasts this transmission to recruiters, collaborators, and
   curious travelers alike.`,
  `May the source be with you...`,
];

function Crawl({ onReplay }) {
  return (
    <div className="theater__crawl-phase">
      <p className="theater__longago">
        A long time ago, in a codebase far,
        <br />
        far away....
      </p>

      <div className="crawl-viewport">
        <div className="crawl">
          <p className="crawl__episode">EPISODE IV</p>
          <h1 className="crawl__title">A NEW PORTFOLIO</h1>
          {CRAWL.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>

      <div className="theater__fleet" aria-hidden="true">
        <Invader size={22} />
        <Invader size={28} className="theater__invader--amber" />
        <Invader size={22} />
      </div>

      <div className="theater__controls">
        <button className="theater__btn" onClick={onReplay}>
          [ ./replay ]
        </button>
        <a className="theater__btn theater__btn--alt" href="#top">
          [ ./return_to_os ]
        </a>
      </div>
    </div>
  );
}

function BootTheater() {
  const [phase, setPhase] = useState('boot'); // boot -> crawl
  const [runId, setRunId] = useState(0);

  return (
    <div className="theater">
      {phase === 'boot' ? (
        <Boot key={runId} onDone={() => setPhase('crawl')} />
      ) : (
        <Crawl
          onReplay={() => {
            setRunId((n) => n + 1);
            setPhase('boot');
          }}
        />
      )}
    </div>
  );
}

export default BootTheater;
