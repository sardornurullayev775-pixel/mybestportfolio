import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

export function Contact() {
  const { t, lang } = useApp();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('up'); });
    }, { threshold: 0.1 });
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => obs.observe(el));
    }, 100);
    return () => { clearTimeout(timer); obs.disconnect(); };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const socials = [
    { ico: '💻', label: 'GitHub', sub: 'github.com/sardor', href: 'https://github.com', color: 'rgba(255,255,255,0.06)' },
    { ico: '✈️', label: 'Telegram', sub: '@sardor_dev', href: 'https://t.me', color: 'rgba(0,136,204,0.08)' },
    { ico: '🔗', label: 'LinkedIn', sub: 'Sardor Nurillayev', href: 'https://linkedin.com', color: 'rgba(10,102,194,0.08)' },
    { ico: '📘', label: 'Facebook', sub: 'Sardor Nurillayev', href: 'https://facebook.com', color: 'rgba(24,119,242,0.08)' },
  ];

  return (
    <div className="page">
      {/* Hero */}
      <section className="sec" style={{ paddingTop: '5rem' }}>
        <div className="contact-hero reveal">
          <div className="contact-glow" />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div className="stag" style={{ justifyContent: 'center' }}>{t('contact.tag')}</div>
            <h1 className="contact-big">
              {lang === 'uz'
                ? <>Birgalikda <span className="grad-text">ajoyib</span><br />narsa quraylik</>
                : <>Let's Build <span className="grad-text">Something</span><br />Exceptional</>
              }
            </h1>
            <p className="contact-sub">{t('contact.hero.sub')}</p>
            <div className="socials">
              {socials.map(s => (
                <a href={s.href} className="soc-link" key={s.label} target="_blank" rel="noopener noreferrer" style={{ background: s.color }}>
                  <span style={{ fontSize: '1.1rem' }}>{s.ico}</span>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: '700', fontSize: '0.85rem' }}>{s.label}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--txt2)', fontFamily: "'JetBrains Mono',monospace" }}>{s.sub}</div>
                  </div>
                </a>
              ))}
            </div>
            <div className="contact-email-box">
              <span style={{ fontSize: '1.2rem' }}>📧</span>
              <span style={{ color: 'var(--cyan)', fontWeight: '700' }}>sardornurillayev</span>
              <span style={{ color: 'var(--txt2)' }}>@gmail.com</span>
              <span style={{ width: '6px', height: '6px', background: 'var(--green)', borderRadius: '50%', marginLeft: '4px', boxShadow: '0 0 8px var(--green)' }} />
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Form + Info */}
      <section className="sec">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
          {/* Info */}
          <div>
            <div className="stag reveal-l">Get in Touch</div>
            <h2 className="stitle reveal-l" style={{ fontSize: 'clamp(1.5rem,3vw,2.2rem)' }}>{t('contact.title')}</h2>
            <p className="reveal-l" style={{ color: 'var(--txt2)', lineHeight: '1.85', fontSize: '0.95rem', marginBottom: '2rem' }}>{t('contact.info')}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} className="reveal-l">
              {[
                { ico: '📧', title: 'Email', val: 'sardornurillayev@gmail.com', color: 'var(--cyan)' },
                { ico: '✈️', title: 'Telegram', val: '@sardor_dev', color: 'var(--purple)' },
                { ico: '💻', title: 'GitHub', val: 'github.com/sardor', color: 'var(--txt)' },
                { ico: '⏰', title: t('contact.reply'), val: t('contact.reply.val'), color: 'var(--green)' },
              ].map(c => (
                <div key={c.title} style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem 1.2rem', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '14px', transition: 'all 0.3s' }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(0,245,255,0.2)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}>
                  <span style={{ fontSize: '1.4rem' }}>{c.ico}</span>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--txt2)', fontFamily: "'JetBrains Mono',monospace", marginBottom: '0.15rem' }}>{c.title}</div>
                    <div style={{ fontSize: '0.88rem', fontWeight: '600', color: c.color }}>{c.val}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Availability */}
            <div className="reveal-l" style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.15)', borderRadius: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--green)', borderRadius: '50%', boxShadow: '0 0 10px var(--green)', animation: 'pulse2 2s ease infinite' }} />
                <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--green)' }}>{t('contact.avail')}</span>
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--txt2)', lineHeight: '1.7' }}>{t('contact.avail.desc')}</p>
            </div>
          </div>

          {/* Form */}
          <div className="reveal-r">
            <div className="g-card" style={{ padding: '2.5rem' }}>
              <h3 style={{ fontWeight: '800', fontSize: '1.2rem', marginBottom: '0.5rem' }}>{t('contact.form.title')}</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--txt2)', marginBottom: '2rem' }}>{t('contact.form.sub')}</p>
              {sent && (
                <div style={{ padding: '1rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '12px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--green)', fontSize: '0.88rem', fontWeight: '600' }}>
                  {t('contact.sent')}
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="contact-form-grid">
                  <div className="form-group">
                    <label className="form-label">{t('contact.name')}</label>
                    <input className="form-input" placeholder={lang === 'uz' ? 'Sizning ismingiz' : 'Your name'} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">{t('contact.email')}</label>
                    <input className="form-input" type="email" placeholder="email@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div className="form-group full">
                    <label className="form-label">{t('contact.subject')}</label>
                    <input className="form-input" placeholder={lang === 'uz' ? 'Xabar mavzusi' : 'Message subject'} value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required />
                  </div>
                  <div className="form-group full">
                    <label className="form-label">{t('contact.message')}</label>
                    <textarea className="form-textarea" rows={5} placeholder={lang === 'uz' ? 'Loyihangiz haqida yozing...' : 'Write about your project...'} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
                  </div>
                  <div className="form-group full">
                    <button type="submit" className="form-submit">{t('contact.send')}</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <div className="divider" />
      <section className="sec">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="stag reveal">{t('faq.tag')}</div>
          <h2 className="stitle reveal">{t('faq.title')}</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '1.5rem' }}>
          {[
            { qk: 'faq.q1', ak: 'faq.a1' },
            { qk: 'faq.q2', ak: 'faq.a2' },
            { qk: 'faq.q3', ak: 'faq.a3' },
            { qk: 'faq.q4', ak: 'faq.a4' },
          ].map((faq, i) => (
            <div className="g-card reveal" key={faq.qk} style={{ padding: '2rem', transitionDelay: `${i * 0.08}s` }}>
              <h3 style={{ fontSize: '0.97rem', fontWeight: '800', marginBottom: '0.7rem', color: 'var(--cyan)' }}>{t(faq.qk)}</h3>
              <p style={{ fontSize: '0.83rem', color: 'var(--txt2)', lineHeight: '1.75' }}>{t(faq.ak)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
