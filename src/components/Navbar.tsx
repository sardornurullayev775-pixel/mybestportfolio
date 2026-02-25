import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

// Page-based banner items per route
const pageBanners: Record<string, Array<{ text: string; cls: string }>> = {
  '/': [
    { text: '🚀 Sardor Nurillayev — Frontend Developer', cls: 'accent' },
    { text: '⚡ 20+ Real Projects Delivered', cls: 'purple' },
    { text: '🎯 Dream: Google Software Engineer', cls: 'green' },
    { text: '🏆 Lighthouse Score 95+', cls: 'accent' },
    { text: '🧠 12 Yosh · 1 Yil Tajriba', cls: 'pink' },
    { text: '💻 HTML · CSS · SASS · Bootstrap · JavaScript', cls: 'purple' },
    { text: '📱 Mobile-First Design Approach', cls: 'green' },
    { text: '✨ Clean Code · BEM · Performance-First', cls: 'accent' },
  ],
  '/about': [
    { text: '👤 Sardor haqida batafsil ma\'lumot', cls: 'accent' },
    { text: '🎂 12 yosh · O\'zbekiston', cls: 'purple' },
    { text: '🏫 IT sohasida 1 yildan beri o\'qiyman', cls: 'green' },
    { text: '🌐 O\'zbek · Rus · English', cls: 'pink' },
    { text: '⚙️ BEM · SASS 7-1 Pattern · Clean Architecture', cls: 'accent' },
    { text: '📊 95+ Lighthouse · 100% Responsive', cls: 'purple' },
    { text: '🎯 Maqsad: Google Software Engineer', cls: 'green' },
  ],
  '/projects': [
    { text: '🗂️ 20+ Real Case Studies', cls: 'accent' },
    { text: '🛒 E-Commerce Platform — 40% Faster', cls: 'purple' },
    { text: '📊 Analytics Dashboard — 98/100 Lighthouse', cls: 'green' },
    { text: '🚀 SaaS Landing — 96/100 Lighthouse', cls: 'accent' },
    { text: '🎨 Portfolio Framework — 8 unique sites', cls: 'pink' },
    { text: '🏪 Restaurant Site — 150% more bookings', cls: 'purple' },
    { text: '💼 Corporate Site — 200% organic traffic', cls: 'green' },
  ],
  '/blog': [
    { text: '📝 CSS Architecture Best Practices', cls: 'accent' },
    { text: '⚡ DOM Performance Optimization', cls: 'purple' },
    { text: '📐 Professional Responsive Layouts', cls: 'green' },
    { text: '🔧 Git Workflow for Developers', cls: 'pink' },
    { text: '🚀 12 Yoshda Frontend Developer', cls: 'accent' },
    { text: '💡 Clean Code: 10 ta Asosiy Qoida', cls: 'purple' },
  ],
  '/contact': [
    { text: '📩 Menga yozing — 24 soat ichida javob', cls: 'accent' },
    { text: '✈️ Telegram: @sardor_dev', cls: 'purple' },
    { text: '💻 GitHub: github.com/sardor', cls: 'green' },
    { text: '🔗 LinkedIn: Sardor Nurillayev', cls: 'pink' },
    { text: '💼 Freelance loyihalar uchun ochiqman', cls: 'accent' },
    { text: '🤝 Birgalikda ajoyib narsa quraylik!', cls: 'purple' },
  ],
};

const uzLabels: Record<string, string> = {
  '/': 'Bosh Sahifa',
  '/about': 'Men Haqimda',
  '/projects': 'Loyihalar',
  '/blog': 'Blog',
  '/contact': 'Aloqa',
};
const enLabels: Record<string, string> = {
  '/': 'Home',
  '/about': 'About',
  '/projects': 'Projects',
  '/blog': 'Blog',
  '/contact': 'Contact',
};

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [mob, setMob] = useState(false);
  const location = useLocation();
  const { lang, setLang, theme, toggleTheme, t } = useApp();

  useEffect(() => {
    const fn = () => setSolid(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    setMob(false);
    window.scrollTo(0, 0);
  }, [location]);

  const routes = ['/', '/about', '/projects', '/blog', '/contact'];
  const labels = lang === 'uz' ? uzLabels : enLabels;

  // Get banner items for current page
  const currentBanners = pageBanners[location.pathname] || pageBanners['/'];
  const doubled = [...currentBanners, ...currentBanners]; // loop için double

  return (
    <>
      {/* TOP NAVBAR */}
      <nav className={`nav${solid ? ' solid' : ''}`}>
        <NavLink to="/" className="nav-brand">{'<SN />'}</NavLink>

        <ul className="nav-links">
          {routes.map(r => (
            <li key={r}>
              <NavLink to={r} end className={({ isActive }) => isActive ? 'active' : ''}>
                {labels[r]}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          {/* Language Toggle */}
          <div className="lang-btn">
            <button
              className={`lang-opt${lang === 'uz' ? ' active' : ''}`}
              onClick={() => setLang('uz')}
            >UZ</button>
            <button
              className={`lang-opt${lang === 'en' ? ' active' : ''}`}
              onClick={() => setLang('en')}
            >EN</button>
          </div>

          {/* Theme Toggle */}
          <button className="nav-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          <NavLink to="/contact" className="nav-cta">{t('nav.hire')}</NavLink>

          <button className="hamburger" onClick={() => setMob(!mob)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mob-menu${mob ? ' open' : ''}`}>
        {routes.map(r => (
          <NavLink key={r} to={r} end onClick={() => setMob(false)}>
            {labels[r]}
          </NavLink>
        ))}
        <div className="mob-controls">
          <div className="lang-btn">
            <button className={`lang-opt${lang === 'uz' ? ' active' : ''}`} onClick={() => setLang('uz')}>UZ</button>
            <button className={`lang-opt${lang === 'en' ? ' active' : ''}`} onClick={() => setLang('en')}>EN</button>
          </div>
          <button className="nav-toggle" onClick={toggleTheme}>{theme === 'dark' ? '☀️ Light' : '🌙 Dark'}</button>
        </div>
        <NavLink
          to="/contact"
          className="nav-cta"
          style={{ marginTop: '0.5rem', textAlign: 'center' }}
          onClick={() => setMob(false)}
        >
          {t('nav.hire')}
        </NavLink>
      </div>

      {/* BOTTOM BANNER — page-based loop */}
      <div className="nav-banner">
        <div className="nav-banner-track">
          {doubled.map((item, i) => (
            <div key={i} className={`nb-item ${item.cls}`}>
              <span className="nb-dot" />
              {item.text}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
