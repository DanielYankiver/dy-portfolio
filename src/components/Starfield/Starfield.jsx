import { useEffect, useRef } from 'react';
import './Starfield.css';

// Square-pixel starfield on canvas — slow drift + twinkle.
function Starfield() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    let raf;
    let w;
    let h;

    const resize = () => {
      w = canvas.width = window.innerWidth * DPR;
      h = canvas.height = window.innerHeight * DPR;
    };
    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: 160 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.2 + Math.random() * 0.8, // depth: drives speed, size, brightness
      tw: Math.random() * Math.PI * 2,
    }));

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t = 0;

    const draw = () => {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        if (!reduced) {
          s.y += s.z * 0.00035;
          if (s.y > 1) {
            s.y = 0;
            s.x = Math.random();
          }
        }
        const alpha = s.z * (0.45 + 0.35 * Math.sin(t * 1.8 + s.tw));
        const size = Math.max(1, s.z * 2.4) * DPR;
        ctx.fillStyle = `rgba(190, 255, 210, ${Math.max(alpha, 0.08)})`;
        ctx.fillRect(s.x * w, s.y * h, size, size);
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}

export default Starfield;
