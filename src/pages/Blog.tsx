import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

const postsUz = [
  { emoji: '🎨', grad: 'linear-gradient(135deg,#0a0a20,rgba(124,58,237,0.2))', cat: 'CSS Architecture', title: "Katta Proyektlar Uchun CSS Qanday Tuzilmalash Kerak", excerpt: "SASS 7-1 pattern, BEM metodologiyasi va zamonaviy CSS arxitekturasi haqida to'liq qo'llanma. Katta kod bazalarini qanday tartibli saqlash mumkin.", date: 'Jan 2025', read: '8 daqiqa', tag: 'Intermediate', full: "CSS arxitekturasi — ko'p developerlar e'tibor bermaydigan, lekin keyinchalik azob bo'ladigan narsa. Men o'zimning 20+ loyiha tajribamdan kelib chiqib, eng yaxshi yondashuvlarni baham ko'rmoqchiman.\n\n**SASS 7-1 Pattern nima?**\nBu 7 ta papka va 1 ta asosiy fayl. Har bir papka aniq vazifaga ega:\n- abstracts/ — variables, mixins, functions\n- base/ — reset, typography\n- components/ — buttons, cards, navbar\n- layout/ — grid, header, footer\n- pages/ — page-specific styles\n- themes/ — dark, light\n- vendors/ — third-party\n\n**BEM nima uchun kerak?**\nBlock__Element--Modifier. Bu siz yozgan klassning nima ekanligini boshqa developer 5 sekund ichida tushunishini ta'minlaydi.\n\n.card__header--featured — bu card komponenti, header elementi, featured modifikatori." },
  { emoji: '⚡', grad: 'linear-gradient(135deg,#051510,rgba(0,245,255,0.12))', cat: 'JavaScript Performance', title: 'JavaScript da DOM Performance Optimallashtirish', excerpt: "DOM repaints kamaytirish, debouncing, throttling va samarali vanilla JavaScript yozish bo'yicha amaliy texnikalar. Real loyihalardan misollar.", date: 'Feb 2025', read: '12 daqiqa', tag: 'Advanced', full: "DOM manipulyatsiya — JavaScript ning eng qimmat operatsiyalaridan biri. To'g'ri qilmasangiz, saytingiz sekin ishlaydi.\n\n**Asosiy qoidalar:**\n\n1. DOM ni loop ichida o'qimang — DocumentFragment yoki massivda yig'ing, keyin bir marta qo'shing.\n\n2. Event delegation ishlating — har bir elementga alohida listener qo'ymang.\n\n3. Debounce va Throttle — scroll va resize eventlari uchun shart.\n\n4. requestAnimationFrame — animatsiyalar uchun setTimeout o'rniga.\n\n5. will-change CSS property — GPU acceleration uchun." },
  { emoji: '📐', grad: 'linear-gradient(135deg,#150505,rgba(236,72,153,0.1))', cat: 'Responsive Design', title: 'Professional Responsive Layoutlar Qurish', excerpt: "Mobile-first metodologiya, CSS Grid mastery, Flexbox pattern va oddiy media querylardan tashqariga chiqadigan zamonaviy responsive texnikalar.", date: 'Mar 2025', read: '10 daqiqa', tag: 'Intermediate', full: "Responsive design — bu shunchaki media query emas. Bu yondashuv, bu falsafa.\n\n**Mobile-First nima va nega?**\nAvval eng kichik ekran uchun yozing, keyin kengayting. Bu mantiqan to'g'ri, chunki:\n- Ko'pchilik foydalanuvchilar mobil qurilmadan kiradi\n- Kod sodda va tozaroq bo'ladi\n- Performance yaxshilashadi\n\n**CSS Grid va Flexbox qachon?**\n- Flexbox: 1D layout\n- Grid: 2D layout\n\n**Zamonaviy texnikalar:**\n- clamp() — min, ideal, max o'lchamlar\n- container queries — parent size ga qarab stil\n- aspect-ratio — nisbat saqlash" },
  { emoji: '🔧', grad: 'linear-gradient(135deg,#0a1520,rgba(59,130,246,0.12))', cat: 'Git Workflow', title: "Frontend Developer Uchun Git Best Practices", excerpt: "Conventional commits, branching strategy va GitHub workflow. Jamoa bilan ishlash va kodni professional boshqarish bo'yicha to'liq qo'llanma.", date: 'Apr 2025', read: '7 daqiqa', tag: 'Beginner', full: "Git — har bir developer bilishi shart bo'lgan asbob.\n\n**Conventional Commits:**\nfeat: yangi funksiya\nfix: xato tuzatish\ndocs: hujjat yangilash\nstyle: CSS o'zgarishlar\nrefactor: kod qayta yozish\n\n**Branching Strategy:**\nmain — production\ndevelop — asosiy ishlov berish\nfeature/feature-name — yangi funksiya\nhotfix/bug-name — tezkor tuzatish\n\n**Eng muhim qoidalar:**\n1. Har bir commit — bitta narsa\n2. Commit message — aniq va tushunarli\n3. Pull request — code review uchun" },
  { emoji: '🚀', grad: 'linear-gradient(135deg,#100a20,rgba(245,158,11,0.08))', cat: 'Career', title: "12 Yoshda Frontend Developer Sifatida O'sish", excerpt: "Mening shaxsiy tajribam: 1 yil ichida qanday qilib 0 dan 20+ loyihaga yetdim. Yosh developerlar uchun motivatsiya va amaliy maslahatlar.", date: 'May 2025', read: '6 daqiqa', tag: 'Personal', full: "Bu maqola mening shaxsiy tajribam haqida. 12 yoshda frontend developer bo'lish — qiyin, lekin mumkin.\n\n**Mening yo'lim:**\nYanvar 2024 da HTML ni o'rganishni boshladim. Har kuni 4-6 soat o'tirib o'rgandim.\n\n**Nega Google?**\nGoogle — texnologiya dunyosining cho'qqisi. U yerda ishlash — men uchun eng katta maqsad.\n\n**Yoshlar uchun maslahatlar:**\n1. Har kuni biror narsa o'rgan\n2. Loyihalar qur — nazariya emas, amaliyot\n3. GitHub ga qo'y — portfolio shu yerdan boshlanadi\n4. Maqsad qo'y — konkret, aniq maqsad" },
  { emoji: '💡', grad: 'linear-gradient(135deg,#051510,rgba(16,185,129,0.1))', cat: 'Best Practices', title: "Clean Code: Frontend Developer Uchun 10 ta Qoida", excerpt: "O'qish va tushunish oson kod yozishning 10 ta asosiy qoidasi. Eski kod qayta ko'rib chiqilganda o'zingizga va jamoangizga rahmat aytasiz.", date: 'Jun 2025', read: '9 daqiqa', tag: 'Advanced', full: "Clean Code — bu nafaqat ishlaydi, balki boshqalar ham o'qiy oladigan kod.\n\n**10 ta asosiy qoida:**\n\n1. Aniq nomlash — btn emas, submitButton\n2. Funksiya bitta narsa qilsin\n3. Comments — nima emas, nega\n4. DRY — takrorlashdan qoching\n5. KISS — sodda qoling\n6. Magic numbersdan qoching — const TIMEOUT = 3000\n7. Consistent style — Prettier ishlating\n8. Error handling — har doim\n9. Modullar — fayl 300 qatordan oshmasin\n10. Review — o'z kodingizni o'qing, keyin submit qiling" },
];

const postsEn = [
  { emoji: '🎨', grad: 'linear-gradient(135deg,#0a0a20,rgba(124,58,237,0.2))', cat: 'CSS Architecture', title: 'How to Structure CSS for Large Projects', excerpt: 'A complete guide on SASS 7-1 pattern, BEM methodology and modern CSS architecture. How to keep large codebases organized.', date: 'Jan 2025', read: '8 min', tag: 'Intermediate', full: "CSS architecture — something many developers ignore but suffer from later. I want to share the best approaches from my 20+ project experience.\n\n**What is SASS 7-1 Pattern?**\n7 folders and 1 main file. Each folder has a clear purpose:\n- abstracts/ — variables, mixins, functions\n- base/ — reset, typography\n- components/ — buttons, cards, navbar\n- layout/ — grid, header, footer\n- pages/ — page-specific styles\n- themes/ — dark, light\n- vendors/ — third-party\n\n**Why BEM?**\nBlock__Element--Modifier. This ensures any developer understands what your class does in 5 seconds.\n\n.card__header--featured — card component, header element, featured modifier." },
  { emoji: '⚡', grad: 'linear-gradient(135deg,#051510,rgba(0,245,255,0.12))', cat: 'JavaScript Performance', title: 'Optimizing DOM Performance in JavaScript', excerpt: 'Practical techniques for reducing DOM repaints, debouncing, throttling and writing efficient vanilla JavaScript. Real project examples.', date: 'Feb 2025', read: '12 min', tag: 'Advanced', full: "DOM manipulation is one of JavaScript's most expensive operations. If done wrong, your site will be slow.\n\n**Key Rules:**\n\n1. Don't read DOM inside loops — batch in DocumentFragment, then append once.\n\n2. Use event delegation — don't add separate listeners to every element.\n\n3. Debounce & Throttle — essential for scroll and resize events.\n\n4. requestAnimationFrame — instead of setTimeout for animations.\n\n5. will-change CSS property — for GPU acceleration." },
  { emoji: '📐', grad: 'linear-gradient(135deg,#150505,rgba(236,72,153,0.1))', cat: 'Responsive Design', title: 'Building Professional Responsive Layouts', excerpt: 'Mobile-first methodology, CSS Grid mastery, Flexbox patterns and modern responsive techniques beyond basic media queries.', date: 'Mar 2025', read: '10 min', tag: 'Intermediate', full: "Responsive design is not just media queries. It's an approach, a philosophy.\n\n**What is Mobile-First and Why?**\nWrite for the smallest screen first, then expand. This makes sense because:\n- Most users access from mobile\n- Code becomes simpler and cleaner\n- Performance improves\n\n**When CSS Grid vs Flexbox?**\n- Flexbox: 1D layout\n- Grid: 2D layout\n\n**Modern Techniques:**\n- clamp() — min, ideal, max sizes\n- container queries — style based on parent size\n- aspect-ratio — maintain proportions" },
  { emoji: '🔧', grad: 'linear-gradient(135deg,#0a1520,rgba(59,130,246,0.12))', cat: 'Git Workflow', title: 'Git Best Practices for Frontend Developers', excerpt: 'Conventional commits, branching strategy and GitHub workflow. A complete guide to professional code management and team collaboration.', date: 'Apr 2025', read: '7 min', tag: 'Beginner', full: "Git — a tool every developer must know.\n\n**Conventional Commits:**\nfeat: new feature\nfix: bug fix\ndocs: documentation update\nstyle: CSS changes\nrefactor: code rewrite\n\n**Branching Strategy:**\nmain — production\ndevelop — main development\nfeature/feature-name — new feature\nhotfix/bug-name — quick fix\n\n**Most Important Rules:**\n1. One commit — one thing\n2. Commit message — clear and understandable\n3. Pull request — for code review" },
  { emoji: '🚀', grad: 'linear-gradient(135deg,#100a20,rgba(245,158,11,0.08))', cat: 'Career', title: 'Growing as a Frontend Developer at Age 12', excerpt: 'My personal experience: how I went from 0 to 20+ projects in 1 year. Motivation and practical advice for young developers.', date: 'May 2025', read: '6 min', tag: 'Personal', full: "This article is about my personal experience. Being a frontend developer at 12 — hard, but possible.\n\n**My Path:**\nI started learning HTML in January 2024. I sat and studied 4-6 hours every day.\n\n**Why Google?**\nGoogle is the pinnacle of the tech world. Working there is my biggest goal.\n\n**Advice for Young Developers:**\n1. Learn something every day\n2. Build projects — practice, not just theory\n3. Put it on GitHub — portfolio starts there\n4. Set goals — concrete, clear goals" },
  { emoji: '💡', grad: 'linear-gradient(135deg,#051510,rgba(16,185,129,0.1))', cat: 'Best Practices', title: 'Clean Code: 10 Rules for Frontend Developers', excerpt: 'The 10 core rules for writing readable and understandable code. You and your team will be grateful when revisiting old code.', date: 'Jun 2025', read: '9 min', tag: 'Advanced', full: "Clean Code — not just works, but others can read it too.\n\n**10 Core Rules:**\n\n1. Clear naming — not btn, but submitButton\n2. Function does one thing\n3. Comments — not what, but why\n4. DRY — avoid repetition\n5. KISS — stay simple\n6. Avoid magic numbers — const TIMEOUT = 3000\n7. Consistent style — use Prettier\n8. Error handling — always\n9. Modules — file should not exceed 300 lines\n10. Review — read your own code, then submit" },
];

const tagColors: Record<string, string> = { Intermediate: 'rgba(0,245,255,0.1)', Advanced: 'rgba(124,58,237,0.1)', Beginner: 'rgba(16,185,129,0.1)', Personal: 'rgba(236,72,153,0.1)' };
const tagBorder: Record<string, string> = { Intermediate: 'rgba(0,245,255,0.25)', Advanced: 'rgba(124,58,237,0.25)', Beginner: 'rgba(16,185,129,0.25)', Personal: 'rgba(236,72,153,0.25)' };
const tagTxt: Record<string, string> = { Intermediate: 'var(--cyan)', Advanced: 'var(--purple)', Beginner: 'var(--green)', Personal: 'var(--pink)' };

type Post = typeof postsUz[0];

export function Blog() {
  const { t, lang } = useApp();
  const [active, setActive] = useState<Post | null>(null);
  const posts = lang === 'uz' ? postsUz : postsEn;

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('up'); });
    }, { threshold: 0.1 });
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => obs.observe(el));
    }, 100);
    return () => { clearTimeout(timer); obs.disconnect(); };
  }, [active, lang]);

  if (active) {
    return (
      <div className="page">
        <section className="sec" style={{ paddingTop: '4rem', maxWidth: '820px' }}>
          <button onClick={() => setActive(null)} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '50px', color: 'var(--txt2)', padding: '0.5rem 1.2rem', cursor: 'pointer', fontSize: '0.82rem', marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            {t('blog.back')}
          </button>
          <div style={{ height: '200px', background: active.grad, borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem', marginBottom: '2.5rem' }}>{active.emoji}</div>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.68rem', padding: '0.25rem 0.7rem', background: tagColors[active.tag] || 'var(--card)', border: `1px solid ${tagBorder[active.tag] || 'var(--border)'}`, borderRadius: '50px', color: tagTxt[active.tag] || 'var(--txt2)', fontFamily: "'JetBrains Mono',monospace", fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{active.tag}</span>
            <span style={{ fontSize: '0.68rem', color: 'var(--txt3)', fontFamily: "'JetBrains Mono',monospace", display: 'flex', alignItems: 'center' }}>{active.cat} · {active.date} · {active.read}</span>
          </div>
          <h1 style={{ fontSize: 'clamp(1.5rem,4vw,2.4rem)', fontWeight: '900', letterSpacing: '-0.02em', marginBottom: '1.5rem', lineHeight: '1.2' }}>{active.title}</h1>
          <div style={{ color: 'var(--txt2)', lineHeight: '1.9', fontSize: '0.95rem' }}>
            {active.full.split('\n').map((line, i) => {
              if (line.startsWith('**') && line.endsWith('**')) {
                return <p key={i} style={{ color: 'var(--cyan)', fontWeight: '700', margin: '1.5rem 0 0.5rem' }}>{line.replace(/\*\*/g, '')}</p>;
              }
              if (line.startsWith('- ')) {
                return <p key={i} style={{ paddingLeft: '1rem', borderLeft: '2px solid var(--border)', marginBottom: '0.4rem' }}>{line.slice(2)}</p>;
              }
              return line ? <p key={i} style={{ marginBottom: '0.8rem' }}>{line}</p> : <br key={i} />;
            })}
          </div>
          <div style={{ marginTop: '3rem', padding: '1.5rem', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', background: 'linear-gradient(135deg,var(--cyan),var(--purple))', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '1rem', fontFamily: "'JetBrains Mono',monospace", flexShrink: 0, color: '#fff' }}>SN</div>
            <div>
              <div style={{ fontWeight: '700', fontSize: '0.9rem' }}>Sardor Nurillayev</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--txt2)' }}>{t('blog.author')}</div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page">
      <section className="sec" style={{ paddingTop: '5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="stag reveal">{t('blog.tag')}</div>
          <h1 className="stitle reveal" style={{ fontSize: 'clamp(2rem,5vw,3.5rem)' }}>
            {lang === 'uz'
              ? <>Bilim va <span className="grad-text">Tajriba</span></>
              : <>Knowledge & <span className="grad-text">Experience</span></>
            }
          </h1>
          <p className="sdesc reveal" style={{ margin: '0 auto' }}>{t('blog.desc')}</p>
        </div>

        {/* Featured Post */}
        <div className="reveal" style={{ marginBottom: '2rem', cursor: 'pointer' }} onClick={() => setActive(posts[4])}>
          <div className="g-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden', padding: 0 }}>
            <div style={{ height: '280px', background: posts[4].grad, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem' }}>{posts[4].emoji}</div>
            <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.8rem' }}>
                <span style={{ fontSize: '0.68rem', padding: '0.2rem 0.6rem', background: 'rgba(236,72,153,0.1)', border: '1px solid rgba(236,72,153,0.25)', borderRadius: '50px', color: 'var(--pink)', fontFamily: "'JetBrains Mono',monospace", textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.08em' }}>{t('blog.featured')}</span>
                <span style={{ fontSize: '0.68rem', color: 'var(--txt3)', fontFamily: "'JetBrains Mono',monospace", display: 'flex', alignItems: 'center' }}>{posts[4].cat}</span>
              </div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '800', lineHeight: '1.4', marginBottom: '0.8rem' }}>{posts[4].title}</h2>
              <p style={{ fontSize: '0.83rem', color: 'var(--txt2)', lineHeight: '1.7', marginBottom: '1.2rem' }}>{posts[4].excerpt}</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--txt3)', fontFamily: "'JetBrains Mono',monospace" }}>{posts[4].date}</span>
                <span style={{ fontSize: '0.72rem', color: 'var(--cyan)', fontWeight: '600' }}>{t('blog.read')} {posts[4].read}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="blog-grid">
          {posts.filter((_, i) => i !== 4).map((p, i) => (
            <div className="bl-card reveal" key={p.title} style={{ transitionDelay: `${i * 0.08}s` }} onClick={() => setActive(p)}>
              <div className="bl-cover" style={{ background: p.grad }}>
                <div className="bl-cover-overlay" />
                <span style={{ position: 'relative', zIndex: 1 }}>{p.emoji}</span>
              </div>
              <div className="bl-body">
                <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.65rem', padding: '0.18rem 0.55rem', background: tagColors[p.tag] || 'var(--card)', border: `1px solid ${tagBorder[p.tag] || 'var(--border)'}`, borderRadius: '50px', color: tagTxt[p.tag] || 'var(--txt2)', fontFamily: "'JetBrains Mono',monospace", fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{p.tag}</span>
                </div>
                <div className="bl-cat">{p.cat}</div>
                <div className="bl-title">{p.title}</div>
                <div className="bl-excerpt">{p.excerpt}</div>
                <div className="bl-foot">
                  <span className="bl-date">{p.date} · {p.read}</span>
                  <span className="bl-read">{t('blog.read')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
