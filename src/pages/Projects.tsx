import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

const projectsUz = [
  { num: '01', emoji: '🛒', grad: 'linear-gradient(135deg,#051525,rgba(0,245,255,0.12))', title: 'E-Commerce Platform', category: 'Web Application', tags: ['HTML5', 'SASS', 'JavaScript', 'Bootstrap', 'REST API'], problem: "Mijoz barcha qurilmalarda to'liq responsive bo'lgan, dinamik mahsulot yuklovchi va tez UI interaksiyalariga ega e-commerce tizim yaratishni talab qildi.", solution: "Qayta ishlatiladigan komponentlar yordamida modulli UI strukturasi yaratildi. DOM rendering optimizatsiya qilindi va real-time mahsulot yangilanishi uchun REST API integratsiya qilindi.", result: "Yuklanish tezligi 40% oshdi. Barcha qurilmalarda 100% responsive design ta'minlandi. Lighthouse skori 93 ga yetdi.", live: '#', code: '#' },
  { num: '02', emoji: '📊', grad: 'linear-gradient(135deg,#0d0520,rgba(124,58,237,0.15))', title: 'Analytics Dashboard', category: 'Admin Panel', tags: ['HTML5', 'CSS3', 'JavaScript', 'Chart.js', 'SASS'], problem: "Biznes real-time analytics dashboard ga ega bo'lishni xohladi. Murakkab ma'lumotlar vizualizatsiyasi va texnik bo'lmagan jamoa a'zolari uchun qulay interfeys kerak edi.", solution: "Interaktiv grafiklar, filtrlanadigan jadvallar va responsive grid layout bilan komponent asosidagi dashboard arxitekturasi loyihalandi.", result: "Ma'lumotlar tahlili vaqti 60% kamaydi. Lighthouse performance skori 98/100 ga yetdi. UX foydalanuvchi baholashida 4.8/5.", live: '#', code: '#' },
  { num: '03', emoji: '🚀', grad: 'linear-gradient(135deg,#031510,rgba(16,185,129,0.12))', title: 'SaaS Landing Page', category: 'Marketing Site', tags: ['HTML5', 'SASS', 'JavaScript', 'Animation', 'SEO'], problem: "Startup yuqori konversiyali landing page ga muhtoj edi. Silliq animatsiyalar, kuchli SEO asos va tez dastlabki yuklanish vaqti talab qilindi.", solution: "Semantik HTML5, critical CSS inlining, scroll animatsiyalari va SEO uchun structured data markup bilan performance-optimized landing page yaratildi.", result: "Lighthouse skori 96 ga yetdi. Konversiya darajasi 3.2x oshdi. Google da top ranking qo'lga kiritildi.", live: '#', code: '#' },
  { num: '04', emoji: '🎨', grad: 'linear-gradient(135deg,#150a05,rgba(236,72,153,0.1))', title: 'Portfolio Framework', category: 'Template System', tags: ['HTML5', 'SASS', 'JavaScript', 'CSS Variables', 'BEM'], problem: "Ko'plab mijozlar yagona kod bazasida noyob portfolio saytlariga muhtoj edi. Oson kontent yangilash va premium dizayn talab qilindi.", solution: "CSS custom properties, modular SASS arxitekturasi va JavaScript komponent tizimi bilan qayta ishlatiladigan portfolio shablon tizimi yaratildi.", result: "Yagona kod bazasidan foydalanib 8 ta noyob portfolio sayt yaratildi. Ishlab chiqish vaqti 70% qisqardi.", live: '#', code: '#' },
  { num: '05', emoji: '🏪', grad: 'linear-gradient(135deg,#0a0f1a,rgba(59,130,246,0.1))', title: 'Restaurant Website', category: 'Business Website', tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Google Maps API'], problem: "Restoran onlayn mavjudlikni kuchaytirish va mijozlarni to'g'ridan-to'g'ri onlayn buyurtma qilishga jalb etishni istadi.", solution: "Menyuning dinamik ko'rsatishi, Google Maps integratsiyasi va onlayn bron qilish formasi bilan zamonaviy, appetitli dizayn yaratildi.", result: "Onlayn bronlar 150% oshdi. Saytga tashrif 3x ko'paydi. Google My Business reytingi yaxshilandi.", live: '#', code: '#' },
  { num: '06', emoji: '💼', grad: 'linear-gradient(135deg,#0f0a1a,rgba(245,158,11,0.08))', title: 'Corporate Website', category: 'Corporate', tags: ['HTML5', 'SASS', 'JavaScript', 'AOS', 'SEO'], problem: "Korporativ kompaniya professionallikni aks ettiruvchi, yangi mijozlarni jalb qiladigan va xizmatlarni aniq taqdim etadigan sayt talab qildi.", solution: "Animate On Scroll kutubxonasi, to'liq SEO optimallashtirish va professional dizayn tilidan foydalanib korporativ veb-sayt yaratildi.", result: "Organik qidiruv trafikida 200% o'sish. Yangi biznes so'rovlari 80% oshdi. Core Web Vitals barcha ko'rsatkichlarda yashil.", live: '#', code: '#' },
];

const projectsEn = [
  { num: '01', emoji: '🛒', grad: 'linear-gradient(135deg,#051525,rgba(0,245,255,0.12))', title: 'E-Commerce Platform', category: 'Web Application', tags: ['HTML5', 'SASS', 'JavaScript', 'Bootstrap', 'REST API'], problem: "Client required a fully responsive e-commerce system with dynamic product loading and fast UI interactions across all devices.", solution: "Created a modular UI structure using reusable components. Optimized DOM rendering and integrated REST API for real-time product updates. Implemented lazy loading.", result: "Loading speed improved by 40%. 100% responsive design achieved across all devices. Lighthouse score reached 93.", live: '#', code: '#' },
  { num: '02', emoji: '📊', grad: 'linear-gradient(135deg,#0d0520,rgba(124,58,237,0.15))', title: 'Analytics Dashboard', category: 'Admin Panel', tags: ['HTML5', 'CSS3', 'JavaScript', 'Chart.js', 'SASS'], problem: "A business needed a real-time analytics dashboard with complex data visualization and a user-friendly interface for non-technical team members.", solution: "Designed component-based dashboard architecture with interactive charts, filterable tables and responsive grid layout using CSS Grid and Flexbox.", result: "Data analysis time reduced by 60%. Lighthouse performance score reached 98/100. UX rated 4.8/5 by users.", live: '#', code: '#' },
  { num: '03', emoji: '🚀', grad: 'linear-gradient(135deg,#031510,rgba(16,185,129,0.12))', title: 'SaaS Landing Page', category: 'Marketing Site', tags: ['HTML5', 'SASS', 'JavaScript', 'Animation', 'SEO'], problem: "A startup needed a high-conversion landing page with smooth animations, strong SEO foundation and fast initial load time.", solution: "Built a performance-optimized landing page with semantic HTML5, critical CSS inlining, scroll animations and structured data markup for SEO.", result: "Lighthouse score reached 96. Conversion rate increased by 3.2x. Top ranking achieved on Google.", live: '#', code: '#' },
  { num: '04', emoji: '🎨', grad: 'linear-gradient(135deg,#150a05,rgba(236,72,153,0.1))', title: 'Portfolio Framework', category: 'Template System', tags: ['HTML5', 'SASS', 'JavaScript', 'CSS Variables', 'BEM'], problem: "Multiple clients needed unique portfolio sites from a single codebase. Easy content updates and premium design were required.", solution: "Built a reusable portfolio template system with CSS custom properties, modular SASS architecture and JavaScript component system.", result: "8 unique portfolio sites created from a single codebase. Development time reduced by 70%.", live: '#', code: '#' },
  { num: '05', emoji: '🏪', grad: 'linear-gradient(135deg,#0a0f1a,rgba(59,130,246,0.1))', title: 'Restaurant Website', category: 'Business Website', tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Google Maps API'], problem: "A restaurant wanted to strengthen online presence and attract customers to book directly online.", solution: "Created a modern, appetizing design with dynamic menu display, Google Maps integration and an online reservation form.", result: "Online reservations increased by 150%. Site visits grew 3x. Google My Business rating improved.", live: '#', code: '#' },
  { num: '06', emoji: '💼', grad: 'linear-gradient(135deg,#0f0a1a,rgba(245,158,11,0.08))', title: 'Corporate Website', category: 'Corporate', tags: ['HTML5', 'SASS', 'JavaScript', 'AOS', 'SEO'], problem: "A corporate company needed a website that reflects professionalism, attracts new clients and presents services clearly.", solution: "Built a corporate website using Animate On Scroll library, full SEO optimization and professional design language.", result: "200% growth in organic search traffic. New business inquiries up 80%. Core Web Vitals all green.", live: '#', code: '#' },
];

const catsUz = ['Barchasi', 'Web Application', 'Admin Panel', 'Marketing Site', 'Template System', 'Business Website', 'Corporate'];
const catsEn = ['All', 'Web Application', 'Admin Panel', 'Marketing Site', 'Template System', 'Business Website', 'Corporate'];

export function Projects() {
  const { t, lang } = useApp();
  const [filter, setFilter] = useState('all');

  const projects = lang === 'uz' ? projectsUz : projectsEn;
  const cats = lang === 'uz' ? catsUz : catsEn;
  const allLabel = lang === 'uz' ? 'Barchasi' : 'All';

  const filtered = filter === 'all' || filter === allLabel
    ? projects
    : projects.filter(p => p.category === filter);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('up'); });
    }, { threshold: 0.08 });
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => obs.observe(el));
    }, 100);
    return () => { clearTimeout(timer); obs.disconnect(); };
  }, [filter, lang]);

  return (
    <div className="page">
      <section className="sec" style={{ paddingTop: '5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="stag reveal">{t('proj.tag')}</div>
          <h1 className="stitle reveal" style={{ fontSize: 'clamp(2rem,5vw,3.5rem)' }}>
            {lang === 'uz'
              ? <>Mening <span className="grad-text">Loyihalarim</span></>
              : <>My <span className="grad-text">Projects</span></>
            }
          </h1>
          <p className="sdesc reveal" style={{ margin: '0 auto' }}>{t('proj.desc')}</p>
        </div>

        {/* Filter */}
        <div className="reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center', marginBottom: '3rem' }}>
          {cats.map(c => (
            <button key={c} onClick={() => setFilter(c === allLabel ? 'all' : c)} style={{
              padding: '0.45rem 1.1rem', borderRadius: '50px', cursor: 'pointer',
              fontSize: '0.78rem', fontWeight: '600', fontFamily: "'JetBrains Mono',monospace",
              border: (filter === 'all' ? c === allLabel : filter === c) ? '1px solid var(--cyan)' : '1px solid var(--border)',
              background: (filter === 'all' ? c === allLabel : filter === c) ? 'rgba(0,245,255,0.1)' : 'var(--card)',
              color: (filter === 'all' ? c === allLabel : filter === c) ? 'var(--cyan)' : 'var(--txt2)',
              transition: 'all 0.25s',
            }}>{c}</button>
          ))}
        </div>

        <div className="projects-list">
          {filtered.map((p, i) => (
            <div className="proj-card reveal" key={p.num} style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="proj-visual" style={{ background: p.grad }}>
                <div className="proj-emoji">{p.emoji}</div>
                <div className="proj-badge-wrap">
                  {p.tags.map(tg => <span className="proj-tech" key={tg}>{tg}</span>)}
                </div>
                <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(0,0,0,0.6)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.3rem 0.7rem', fontSize: '0.68rem', fontFamily: "'JetBrains Mono',monospace", color: 'var(--txt2)' }}>{p.category}</div>
              </div>
              <div className="proj-body">
                <div>
                  <div className="proj-num">Project {p.num}</div>
                  <div className="proj-type">📁 Case Study</div>
                  <div className="proj-title">{p.title}</div>
                  <div className="case-blocks">
                    <div className="case-b">
                      <div className="case-b-label prob">{t('proj.problem')}</div>
                      <div className="case-b-text">{p.problem}</div>
                    </div>
                    <div className="case-b">
                      <div className="case-b-label sol">{t('proj.solution')}</div>
                      <div className="case-b-text">{p.solution}</div>
                    </div>
                    <div className="case-b">
                      <div className="case-b-label res">{t('proj.result')}</div>
                      <div className="case-b-text res-text">{p.result}</div>
                    </div>
                  </div>
                </div>
                <div className="proj-links">
                  <a href={p.live} className="proj-link">{t('proj.live')}</a>
                  <a href={p.code} className="proj-link">{t('proj.code')}</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="stats-wrap reveal">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="stag">Stats</div>
            <h2 className="stitle">{lang === 'uz' ? 'Loyihalar Statistikasi' : 'Project Statistics'}</h2>
          </div>
          <div className="stats-grid">
            {[
              { ico: '🗂️', n: '20+', l: lang === 'uz' ? 'Jami Loyihalar' : 'Total Projects' },
              { ico: '✅', n: '100%', l: lang === 'uz' ? 'Muvaffaqiyatli' : 'Success Rate' },
              { ico: '⚡', n: '40%', l: lang === 'uz' ? "O'rtacha Tezlik Oshishi" : 'Avg Speed Boost' },
              { ico: '⭐', n: '5/5', l: lang === 'uz' ? 'Mijoz Bahosi' : 'Client Rating' },
            ].map(s => (
              <div className="stat-box" key={s.l}>
                <div className="stat-ico">{s.ico}</div>
                <div className="stat-num" style={{ fontSize: '2.5rem' }}>{s.n}</div>
                <div className="stat-lbl">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
