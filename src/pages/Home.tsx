import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const rolesUz = ['Frontend Developer', 'UI Engineer', 'Problem Solver', 'Web Architect', 'Clean Code Advocate'];
const rolesEn = ['Frontend Developer', 'UI Engineer', 'Problem Solver', 'Web Architect', 'Clean Code Advocate'];

function useTyping(words: string[]) {
  const [text, setText] = useState('');
  const [idx, setIdx] = useState(0);
  const [typing, setTyping] = useState(true);
  useEffect(() => {
    const word = words[idx];
    let i = typing ? 0 : word.length;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (typing) {
        if (i <= word.length) { setText(word.slice(0, i)); i++; t = setTimeout(tick, 75); }
        else { t = setTimeout(() => setTyping(false), 2200); }
      } else {
        if (i >= 0) { setText(word.slice(0, i)); i--; t = setTimeout(tick, 38); }
        else { setIdx(p => (p + 1) % words.length); setTyping(true); }
      }
    };
    t = setTimeout(tick, 120);
    return () => clearTimeout(t);
  }, [idx, typing, words]);
  return text;
}

export function Home() {
  const { t, lang } = useApp();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const typed = useTyping(lang === 'uz' ? rolesUz : rolesEn);
  const [prog, setProg] = useState(0);
  const curDot = useRef<HTMLDivElement>(null);
  const curRing = useRef<HTMLDivElement>(null);

  // Particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let raf: number;
    const pts: { x: number; y: number; vx: number; vy: number; r: number; a: number; c: string }[] = [];
    const cols = ['rgba(0,245,255,', 'rgba(124,58,237,', 'rgba(236,72,153,'];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    for (let i = 0; i < 90; i++) pts.push({
      x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight,
      vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
      r: Math.random() * 1.8 + .4, a: Math.random() * .35 + .05,
      c: cols[Math.floor(Math.random() * cols.length)],
    });
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c + p.a + ')'; ctx.fill();
      });
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(0,245,255,${.035 * (1 - d / 120)})`; ctx.lineWidth = .6; ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  // Scroll progress
  useEffect(() => {
    const fn = () => {
      const s = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
      setProg(h > 0 ? (s / h) * 100 : 0);
    };
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // Custom cursor
  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      if (curDot.current) { curDot.current.style.left = mx + 'px'; curDot.current.style.top = my + 'px'; }
    };
    const anim = () => {
      rx += (mx - rx) * .13; ry += (my - ry) * .13;
      if (curRing.current) { curRing.current.style.left = rx + 'px'; curRing.current.style.top = ry + 'px'; }
      requestAnimationFrame(anim);
    };
    window.addEventListener('mousemove', onMove);
    const id = requestAnimationFrame(anim);
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(id); };
  }, []);

  // Parallax
  useEffect(() => {
    const hero = document.querySelector('.hero-left') as HTMLElement;
    const fn = (e: MouseEvent) => {
      if (!hero) return;
      const x = (e.clientX / window.innerWidth - .5) * 14, y = (e.clientY / window.innerHeight - .5) * 7;
      hero.style.transform = `translate(${x}px,${y}px)`;
    };
    window.addEventListener('mousemove', fn);
    return () => window.removeEventListener('mousemove', fn);
  }, []);

  // Reveal
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('up'); });
    }, { threshold: 0.12 });
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => obs.observe(el));
    }, 300);
    return () => { clearTimeout(timer); obs.disconnect(); };
  }, []);

  return (
    <div className="page">
      <div className="cur-dot" ref={curDot} />
      <div className="cur-ring" ref={curRing} />
      <div className="progress-bar" style={{ width: `${prog}%` }} />

      {/* HERO */}
      <div className="hero-wrap">
        <canvas ref={canvasRef} className="hero-canvas" />
        <div className="hero-glow" />
        <div className="hero-inner">
          <div className="hero-left">
            <div className="hero-avail">
              <div className="avail-dot" />
              {t('hero.available')}
            </div>
            <h1 className="hero-name">
              <span className="grad-text">Sardor</span>
              <br />
              <span className="grad-text">Nurillayev</span>
            </h1>
            <div className="hero-sub">Frontend Developer</div>
            <div className="typing-row">
              <span className="typed">{typed}</span>
              <span className="tcursor" />
            </div>
            <p className="hero-desc">{t('hero.desc')}</p>
            <div className="hero-btns">
              <Link to="/projects" className="btn-main">{t('hero.projects')}</Link>
              <Link to="/about" className="btn-sec">{t('hero.about')}</Link>
              <Link to="/contact" className="btn-ghost-s">{t('hero.hire')}</Link>
            </div>
          </div>

          {/* Profile Card */}
          <div className="hero-card">
            <div className="hero-avatar">SN</div>
            <div className="hc-name">Sardor Nurillayev</div>
            <div className="hc-role">// Frontend Developer</div>
            <div className="hc-stats">
              <div className="hcs-item">
                <div className="hcs-num">12</div>
                <div className="hcs-lbl">{t('hero.age')}</div>
              </div>
              <div className="hcs-item">
                <div className="hcs-num">20+</div>
                <div className="hcs-lbl">Projects</div>
              </div>
              <div className="hcs-item">
                <div className="hcs-num">1yr</div>
                <div className="hcs-lbl">{t('hero.exp')}</div>
              </div>
              <div className="hcs-item">
                <div className="hcs-num">95+</div>
                <div className="hcs-lbl">Lighthouse</div>
              </div>
            </div>
            <div className="hc-stack">
              {['HTML5', 'CSS3', 'SASS', 'Bootstrap', 'JavaScript', 'Git'].map(tag => (
                <span className="hc-tag" key={tag}>{tag}</span>
              ))}
            </div>
            <div style={{ marginTop: '1rem', padding: '0.7rem', background: 'rgba(0,245,255,0.04)', border: '1px solid rgba(0,245,255,0.12)', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '1rem' }}>🎯</span>
              <span style={{ fontSize: '0.72rem', color: 'var(--txt2)' }}>
                {t('hero.dream')}
              </span>
            </div>
          </div>
        </div>

        <div className="hero-scroll-ind">
          <div className="scroll-mouse"><div className="scroll-wheel" /></div>
          <span>Scroll</span>
        </div>
      </div>

      {/* QUICK STATS */}
      <section className="sec">
        <div className="stats-wrap reveal">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="stag">{t('stats.tag')}</div>
            <h2 className="stitle">{t('stats.title')}</h2>
          </div>
          <div className="stats-grid">
            {[
              { ico: '🚀', n: 20, s: '+', l: t('stats.l1') },
              { ico: '💻', n: 50, s: 'K+', l: t('stats.l2') },
              { ico: '⏳', n: 1, s: 'yr', l: t('stats.l3') },
              { ico: '⚡', n: 95, s: '+', l: t('stats.l4') },
            ].map(st => (
              <div className="stat-box" key={st.l}>
                <div className="stat-ico">{st.ico}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '2px' }}>
                  <span className="stat-num">{st.n}</span>
                  <span className="stat-suf">{st.s}</span>
                </div>
                <div className="stat-lbl">{st.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* WHY ME */}
      <section className="sec">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="stag reveal">{t('why.tag')}</div>
          <h2 className="stitle reveal">{t('why.title')}</h2>
          <p className="sdesc reveal" style={{ margin: '0 auto' }}>{t('why.desc')}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }}>
          {[
            { ico: '🧠', tk: 'why.c1t', dk: 'why.c1d', color: 'var(--cyan)' },
            { ico: '🏗️', tk: 'why.c2t', dk: 'why.c2d', color: 'var(--purple)' },
            { ico: '⚡', tk: 'why.c3t', dk: 'why.c3d', color: 'var(--pink)' },
            { ico: '🎯', tk: 'why.c4t', dk: 'why.c4d', color: 'var(--green)' },
            { ico: '📱', tk: 'why.c5t', dk: 'why.c5d', color: 'var(--yellow)' },
            { ico: '🔍', tk: 'why.c6t', dk: 'why.c6d', color: 'var(--cyan)' },
          ].map((c, i) => (
            <div className="g-card reveal" key={c.tk} style={{ padding: '2rem', transitionDelay: `${i * 0.08}s` }}>
              <div style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>{c.ico}</div>
              <h3 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '0.6rem', color: c.color }}>{t(c.tk)}</h3>
              <p style={{ fontSize: '0.83rem', color: 'var(--txt2)', lineHeight: '1.75' }}>{t(c.dk)}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* FEATURED PROJECTS */}
      <section className="sec">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div className="stag reveal">{t('feat.tag')}</div>
            <h2 className="stitle reveal">{t('feat.title')}</h2>
          </div>
          <Link to="/projects" className="btn-sec reveal" style={{ whiteSpace: 'nowrap' }}>{t('feat.all')}</Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '1.5rem' }}>
          {[
            { emoji: '🛒', title: 'E-Commerce Platform', desc: t('feat.p1'), tags: ['HTML', 'SASS', 'JS', 'Bootstrap'], grad: 'linear-gradient(135deg,#0a192f,rgba(0,245,255,0.1))' },
            { emoji: '📊', title: 'Admin Dashboard', desc: t('feat.p2'), tags: ['HTML', 'CSS', 'Chart.js', 'JS'], grad: 'linear-gradient(135deg,#1a0a2e,rgba(124,58,237,0.12))' },
          ].map((p, i) => (
            <div className="g-card reveal" key={p.title} style={{ overflow: 'hidden', transitionDelay: `${i * 0.1}s` }}>
              <div style={{ height: '180px', background: p.grad, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3.5rem', borderRadius: '16px 16px 0 0', marginBottom: '1.5rem' }}>
                {p.emoji}
              </div>
              <div style={{ padding: '0 1.5rem 1.5rem' }}>
                <h3 style={{ fontWeight: '800', fontSize: '1.1rem', marginBottom: '0.5rem' }}>{p.title}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--txt2)', lineHeight: '1.65', marginBottom: '1rem' }}>{p.desc}</p>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                  {p.tags.map(tg => <span className="hc-tag" key={tg}>{tg}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* CTA */}
      <section className="sec" style={{ textAlign: 'center' }}>
        <div className="contact-hero reveal" style={{ padding: '4rem 2rem' }}>
          <div className="contact-glow" />
          <p style={{ fontSize: '0.85rem', color: 'var(--cyan)', fontFamily: "'JetBrains Mono',monospace", marginBottom: '1rem', position: 'relative', zIndex: 1 }}>// {t('cta.tag')}</p>
          <h2 className="contact-big" style={{ maxWidth: '600px', margin: '0 auto 1rem' }}>
            {lang === 'uz'
              ? <>Kelajak <span className="grad-text">birga</span> quriladi</>
              : <>The Future is <span className="grad-text">Built Together</span></>
            }
          </h2>
          <p style={{ color: 'var(--txt2)', marginBottom: '2.5rem', position: 'relative', zIndex: 1 }}>{t('cta.desc')}</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
            <Link to="/contact" className="btn-main">{t('cta.contact')}</Link>
            <Link to="/projects" className="btn-sec">{t('cta.projects')}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
