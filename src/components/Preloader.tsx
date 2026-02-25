import { useEffect, useState } from 'react';

export function Preloader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2200);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className={`preloader${done ? ' done' : ''}`}>
      <div className="pl-logo">{'< sardor.dev />'}</div>
      <div className="pl-track"><div className="pl-fill" /></div>
      <div className="pl-text">LOADING...</div>
    </div>
  );
}
