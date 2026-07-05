import { useEffect, useState } from 'react';

export default function useTypewriter(text, speed = 60, startDelay = 400) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let interval;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            clearInterval(interval);
            return c;
          }
          return c + 1;
        });
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  return { typed: text.slice(0, count), done: count >= text.length };
}
