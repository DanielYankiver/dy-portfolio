import { useEffect, useState } from 'react';
import './Boot.css';

const ASCII = String.raw`
 ██████╗ ██╗   ██╗       ██████╗ ███████╗
 ██╔══██╗╚██╗ ██╔╝      ██╔═══██╗██╔════╝
 ██║  ██║ ╚████╔╝ █████╗██║   ██║███████╗
 ██║  ██║  ╚██╔╝  ╚════╝██║   ██║╚════██║
 ██████╔╝   ██║         ╚██████╔╝███████║
 ╚═════╝    ╚═╝          ╚═════╝ ╚══════╝`;

const LINES = [
  'YANKIVER BIOS v4.2.0 — DY Systems Inc.',
  'Copyright (C) 1984-2026. All rights reserved.',
  '',
  'Memory test: 65536 KB .............. OK',
  'CPU: Motorola 68000 @ 7.8 MHz ...... OK',
  'Detecting creative hardware ........ FOUND',
  '',
  'Loading drivers:',
  '  swift.sys ........................ LOADED',
  '  react_native.drv ................. LOADED',
  '  arkit.ko ......................... LOADED',
  '  filmmaker.dll .................... LOADED',
  '  beard.sys ........................ LOADED',
  '',
  'Mounting /dev/portfolio ............ OK',
  '',
  'Booting DY-OS v2.0 ...',
];

function Boot({ onDone }) {
  const [lineCount, setLineCount] = useState(0);
  const [phase, setPhase] = useState('typing'); // typing -> ready -> off

  useEffect(() => {
    if (phase !== 'typing') return;
    if (lineCount >= LINES.length) {
      setPhase('ready');
      return;
    }
    const delay = LINES[lineCount] === '' ? 100 : 70 + Math.random() * 110;
    const t = setTimeout(() => setLineCount((n) => n + 1), delay);
    return () => clearTimeout(t);
  }, [lineCount, phase]);

  useEffect(() => {
    if (phase !== 'ready') return;
    const t = setTimeout(() => setPhase('off'), 800);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'off') return;
    const t = setTimeout(onDone, 420);
    return () => clearTimeout(t);
  }, [phase, onDone]);

  useEffect(() => {
    const skip = () => {
      setLineCount(LINES.length);
      setPhase((p) => (p === 'typing' || p === 'ready' ? 'off' : p));
    };
    window.addEventListener('keydown', skip);
    window.addEventListener('click', skip);
    return () => {
      window.removeEventListener('keydown', skip);
      window.removeEventListener('click', skip);
    };
  }, []);

  return (
    <div className={`boot ${phase === 'off' ? 'boot--off' : ''}`}>
      <pre className="boot__ascii">{ASCII}</pre>
      <div className="boot__lines">
        {LINES.slice(0, lineCount).map((line, i) => (
          <p key={i}>{line || ' '}</p>
        ))}
        {phase === 'typing' && <p className="boot__cursor">█</p>}
      </div>
      <p className="boot__skip">[ press any key to skip ]</p>
    </div>
  );
}

export default Boot;
