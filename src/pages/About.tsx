import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const skillCats = [
  {
    icon: '🧩', titleKey: 'skills.core',
    skills: [
      { n: 'HTML5 (Semantic)', v: 97 },
      { n: 'CSS3 + Layouts', v: 95 },
      { n: 'SASS / 7-1 Pattern', v: 88 },
      { n: 'Bootstrap 5', v: 90 },
      { n: 'JavaScript ES6+', v: 85 },
    ]
  },
  {
    icon: '⚙️', titleKey: 'skills.eng',
    skills: [
      { n: 'Component-Based UI', v: 88 },
      { n: 'REST API Integration', v: 82 },
      { n: 'Performance Optim.', v: 87 },
      { n: 'BEM Methodology', v: 92 },
      { n: 'Cross-browser Debug', v: 85 },
    ]
  },
  {
    icon: '🛠️', titleKey: 'skills.tools',
    skills: [
      { n: 'Git & GitHub', v: 83 },
      { n: 'Figma to Code', v: 80 },
      { n: 'Vite / Webpack', v: 72 },
      { n: 'Lighthouse Optim.', v: 88 },
      { n: 'Responsive Design', v: 96 },
    ]
  },
];

const tools = [
  { ico: '📄', name: 'HTML5' }, { ico: '🎨', name: 'CSS3' }, { ico: '💅', name: 'SASS' },
  { ico: '🅱️', name: 'Bootstrap' }, { ico: '⚡', name: 'JavaScript' }, { ico: '🔷', name: 'TypeScript' },
  { ico: '⚛️', name: 'React' }, { ico: '🔧', name: 'Git' }, { ico: '🌐', name: 'GitHub' },
  { ico: '📦', name: 'Vite' }, { ico: '🎭', name: 'Figma' }, { ico: '🔦', name: 'VS Code' },
];

const tlItemsUz = [
  { year: '2024 — Yanvar', title: 'IT Sohasiga Kirish', desc: "Birinchi marta HTML va CSS o'rgandim. Boshlang'ich web sahifalarni yaratdim. Har kuni kamida 4-6 soat o'rganish.", chips: ['HTML', 'CSS', 'Responsive Design', 'VS Code'] },
  { year: '2024 — Mart', title: 'CSS Mastery va SASS', desc: "CSS animatsiyalari, Flexbox, Grid, va SASS arxitekturasini o'zlashtirdim. BEM metodologiyasini o'rgandim.", chips: ['SASS', 'BEM', 'Flexbox', 'CSS Grid', 'Animation'] },
  { year: '2024 — May', title: 'Bootstrap va JavaScript', desc: "Bootstrap 5 va JavaScript ES6+ ni chuqur o'rgandim. DOM manipulyatsiya, event handling va API integration.", chips: ['Bootstrap 5', 'JavaScript', 'DOM', 'API', 'Git'] },
  { year: '2024 — Sentabr', title: '10+ Loyiha va Real Tajriba', desc: "O'ndan ortiq haqiqiy loyihalarni yakunladim. E-commerce, admin dashboard, landing pages va portfolio saytlari.", chips: ['Projects', 'Performance', 'REST API', 'Lighthouse', 'GitHub'] },
  { year: '2025 — Hozir', title: 'Kelajak: React va Beyond', desc: "React, TypeScript va zamonaviy texnologiyalarni o'rganmoqdaman. Google'ga kirish yo'lida har kuni o'sib bormoqdaman.", chips: ['React', 'TypeScript', 'Vite', 'Clean Architecture', 'Google Dream'] },
];
const tlItemsEn = [
  { year: '2024 — January', title: 'Entered the IT Field', desc: "Learned HTML and CSS for the first time. Created beginner web pages. At least 4-6 hours of study daily.", chips: ['HTML', 'CSS', 'Responsive Design', 'VS Code'] },
  { year: '2024 — March', title: 'CSS Mastery & SASS', desc: "Mastered CSS animations, Flexbox, Grid, and SASS architecture. Learned BEM methodology.", chips: ['SASS', 'BEM', 'Flexbox', 'CSS Grid', 'Animation'] },
  { year: '2024 — May', title: 'Bootstrap & JavaScript', desc: "Deeply learned Bootstrap 5 and JavaScript ES6+. DOM manipulation, event handling and API integration.", chips: ['Bootstrap 5', 'JavaScript', 'DOM', 'API', 'Git'] },
  { year: '2024 — September', title: '10+ Projects & Real Experience', desc: "Completed more than 10 real projects. E-commerce, admin dashboards, landing pages and portfolio sites.", chips: ['Projects', 'Performance', 'REST API', 'Lighthouse', 'GitHub'] },
  { year: '2025 — Now', title: 'Future: React & Beyond', desc: "Currently learning React, TypeScript and modern technologies. Growing every day on the path to Google.", chips: ['React', 'TypeScript', 'Vite', 'Clean Architecture', 'Google Dream'] },
];

const philUz = [
  { ico: '🏗️', title: 'Clean Architecture', desc: "Scalable CSS architecture, modular file structure va maintainable code principles. Har bir loyiha uzoq muddatli barqarorlikka mo'ljallangan." },
  { ico: '⚡', title: 'Performance-First', desc: "Lazy loading, image optimization, critical CSS va Lighthouse 95+ — bu mening standartim, opsiya emas." },
  { ico: '♿', title: 'Accessibility', desc: "Semantic HTML, ARIA labels, keyboard navigation va color contrast — har bir foydalanuvchi uchun." },
  { ico: '📱', title: 'Mobile-First', desc: "Avval mobile, keyin desktop. Har qanday ekranda mukammal ko'rinish va ishlash — talab emas, standart." },
];
const philEn = [
  { ico: '🏗️', title: 'Clean Architecture', desc: "Scalable CSS architecture, modular file structure and maintainable code principles. Every project designed for long-term sustainability." },
  { ico: '⚡', title: 'Performance-First', desc: "Lazy loading, image optimization, critical CSS and Lighthouse 95+ — this is my standard, not an option." },
  { ico: '♿', title: 'Accessibility', desc: "Semantic HTML, ARIA labels, keyboard navigation and color contrast — for every user." },
  { ico: '📱', title: 'Mobile-First', desc: "Mobile first, then desktop. Perfect appearance and function on any screen — not a requirement, it's the standard." },
];

export function About() {
  const { t, lang } = useApp();

  const tlItems = lang === 'uz' ? tlItemsUz : tlItemsEn;
  const philItems = lang === 'uz' ? philUz : philEn;

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('up'); });
    }, { threshold: 0.12 });
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => obs.observe(el));
    }, 100);

    // Skill bars
    const sobs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll<HTMLElement>('.sk-fill').forEach(b => {
            const v = b.getAttribute('data-v');
            if (v) b.style.width = v + '%';
          });
        }
      });
    }, { threshold: 0.3 });
    const sel = document.querySelector('.skills-cats');
    if (sel) sobs.observe(sel);

    return () => { clearTimeout(timer); obs.disconnect(); sobs.disconnect(); };
  }, [lang]);

  return (
    <div className="page">
      {/* HERO */}
      <section className="sec" style={{ paddingTop: '5rem' }}>
        <div className="about-grid">
          <div>
            <div className="stag reveal-l">{t('about.tag')}</div>
            <h1 className="stitle reveal-l" style={{ fontSize: 'clamp(2rem,5vw,3.5rem)' }}>
              {lang === 'uz'
                ? <><span className="grad-text">Sardor</span><br />Nurillayev</>
                : <>I'm <span className="grad-text">Sardor</span><br />Nurillayev</>
              }
            </h1>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '1.2rem 0' }} className="reveal-l">
              {[lang === 'uz' ? '12 Yosh' : 'Age 12', lang === 'uz' ? 'IT sohasida 1 yil' : '1 Year in IT', 'Frontend Dev', '20+ Projects'].map(tg => (
                <span key={tg} style={{ fontSize: '0.72rem', padding: '0.3rem 0.8rem', background: 'rgba(0,245,255,0.06)', border: '1px solid rgba(0,245,255,0.2)', borderRadius: '50px', color: 'var(--cyan)', fontFamily: "'JetBrains Mono',monospace" }}>{tg}</span>
              ))}
            </div>
            <p className="reveal-l" style={{ color: 'var(--txt2)', lineHeight: '1.9', fontSize: '0.97rem', marginBottom: '1.2rem' }}>{t('about.p1')}</p>
            <p className="reveal-l" style={{ color: 'var(--txt2)', lineHeight: '1.9', fontSize: '0.97rem', marginBottom: '1.2rem' }}>{t('about.p2')}</p>
            <p className="reveal-l" style={{ color: 'var(--txt2)', lineHeight: '1.9', fontSize: '0.97rem' }}>{t('about.p3')}</p>

            <div className="about-info-grid reveal" style={{ marginTop: '2rem' }}>
              {[
                { n: '20+', l: lang === 'uz' ? 'Loyihalar' : 'Projects' },
                { n: '1yr', l: lang === 'uz' ? 'Tajriba' : 'Experience' },
                { n: '95+', l: 'Lighthouse' },
                { n: '∞', l: lang === 'uz' ? 'Ambitsiya' : 'Ambition' },
              ].map(s => (
                <div className="ai-card" key={s.l}>
                  <div className="ai-num">{s.n}</div>
                  <div className="ai-lbl">{s.l}</div>
                </div>
              ))}
            </div>

            <div className="about-facts reveal" style={{ marginTop: '1.5rem' }}>
              {[
                { ico: '🎂', lbl: t('about.f1'), val: t('about.f1v') },
                { ico: '📍', lbl: t('about.f2'), val: t('about.f2v') },
                { ico: '🎓', lbl: t('about.f3'), val: t('about.f3v') },
                { ico: '💼', lbl: t('about.f4'), val: t('about.f4v') },
                { ico: '🌐', lbl: t('about.f5'), val: t('about.f5v') },
                { ico: '🎯', lbl: t('about.f6'), val: t('about.f6v') },
              ].map(f => (
                <div className="fact-row" key={f.lbl}>
                  <span className="fact-icon">{f.ico}</span>
                  <span className="fact-lbl">{f.lbl}</span>
                  <span className="fact-val">{f.val}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '2rem' }} className="reveal">
              <Link to="/projects" className="btn-main">🗂️ {lang === 'uz' ? 'Loyihalar' : 'Projects'}</Link>
              <Link to="/contact" className="btn-sec">📩 {lang === 'uz' ? 'Bog\'lanish' : 'Contact'}</Link>
            </div>
          </div>

          <div className="about-visual reveal-r">
            <div className="about-pic">
              <div className="about-pic-glow" />
              <div className="about-pic-inner">SN</div>
            </div>
            <div className="about-badges right">
              <div className="ab-badge">🎯 Google Dream</div>
              <div className="ab-badge">⚡ Performance First</div>
            </div>
            <div className="about-badges left">
              <div className="ab-badge">🧩 Clean Code</div>
              <div className="ab-badge">📱 Mobile First</div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* SKILLS */}
      <section className="sec">
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <div className="stag reveal">{t('skills.tag')}</div>
          <h2 className="stitle reveal">{t('skills.title')}</h2>
          <p className="sdesc reveal" style={{ margin: '0 auto 3rem' }}>{t('skills.desc')}</p>
        </div>
        <div className="skills-cats">
          {skillCats.map((cat, ci) => (
            <div className="sk-cat reveal" key={cat.titleKey} style={{ transitionDelay: `${ci * 0.12}s` }}>
              <div className="sk-cat-icon">{cat.icon}</div>
              <div className="sk-cat-name">{t(cat.titleKey)}</div>
              <div className="sk-items">
                {cat.skills.map(sk => (
                  <div className="sk-row" key={sk.n}>
                    <div className="sk-top">
                      <span className="sk-name">{sk.n}</span>
                      <span className="sk-pct">{sk.v}%</span>
                    </div>
                    <div className="sk-track"><div className="sk-fill" data-v={sk.v} /></div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* TOOLS */}
      <section className="sec">
        <div style={{ textAlign: 'center' }}>
          <div className="stag reveal">{t('tool.tag')}</div>
          <h2 className="stitle reveal">{t('tool.title')}</h2>
        </div>
        <div className="tools-grid reveal" style={{ marginTop: '2.5rem' }}>
          {tools.map(tool => (
            <div className="tool-item" key={tool.name}>
              <div className="tool-icon">{tool.ico}</div>
              <div className="tool-name">{tool.name}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* TIMELINE */}
      <section className="sec">
        <div>
          <div className="stag reveal">{t('tl.tag')}</div>
          <h2 className="stitle reveal">{t('tl.title')}</h2>
          <p className="sdesc reveal" style={{ marginBottom: '1rem' }}>{t('tl.desc')}</p>
        </div>
        <div className="tl-wrap">
          {tlItems.map((e, i) => (
            <div className="tl-item reveal" key={e.year} style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className="tl-dot" />
              <div className="tl-year">{e.year}</div>
              <div className="tl-title">{e.title}</div>
              <div className="tl-desc">{e.desc}</div>
              <div className="tl-chips">{e.chips.map(c => <span className="tl-chip" key={c}>{c}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* PHILOSOPHY */}
      <section className="sec">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="stag reveal">{t('phil.tag')}</div>
          <h2 className="stitle reveal">{t('phil.title')}</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '1.5rem' }}>
          {philItems.map((v, i) => (
            <div className="g-card reveal" key={v.title} style={{ padding: '2rem', transitionDelay: `${i * 0.1}s`, display: 'flex', gap: '1.2rem', alignItems: 'flex-start' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(0,245,255,0.06)', border: '1px solid rgba(0,245,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>{v.ico}</div>
              <div>
                <h3 style={{ fontWeight: '800', fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--cyan)' }}>{v.title}</h3>
                <p style={{ fontSize: '0.83rem', color: 'var(--txt2)', lineHeight: '1.75' }}>{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
