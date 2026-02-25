import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Lang = 'uz' | 'en';
type Theme = 'dark' | 'light';

interface AppCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Lang, string>> = {
  // NAV
  'nav.home': { uz: 'Bosh Sahifa', en: 'Home' },
  'nav.about': { uz: 'Men Haqimda', en: 'About' },
  'nav.projects': { uz: 'Loyihalar', en: 'Projects' },
  'nav.blog': { uz: 'Blog', en: 'Blog' },
  'nav.contact': { uz: 'Aloqa', en: 'Contact' },
  'nav.hire': { uz: 'Ishga Olish 🚀', en: 'Hire Me 🚀' },

  // HOME HERO
  'hero.available': { uz: 'Ish va freelance uchun ochiqman', en: 'Open to opportunities · Available for freelance' },
  'hero.desc': { uz: "12-yoshli, IT sohasiga ishtiyoqmand bo'lgan frontend developer. 1 yillik intensiv ta'lim va 20+ loyiha tajribasi bilan kelajakda Googleda ishlashni maqsad qilgan ambitious developer.", en: "A 12-year-old passionate frontend developer. With 1 year of intensive learning and 20+ projects, an ambitious developer aiming to work at Google in the future." },
  'hero.projects': { uz: '🚀 Loyihalarim', en: '🚀 My Projects' },
  'hero.about': { uz: '👤 Men Haqimda', en: '👤 About Me' },
  'hero.hire': { uz: '📩 Ishga Ol', en: '📩 Hire Me' },
  'hero.age': { uz: 'Yoshda', en: 'Years Old' },
  'hero.exp': { uz: 'Tajriba', en: 'Experience' },
  'hero.dream': { uz: "Maqsad: Google Software Engineer", en: "Dream: Google Software Engineer" },

  // STATS
  'stats.title': { uz: "Raqamlarda men", en: "By the Numbers" },
  'stats.tag': { uz: "Ta'sir", en: "Impact" },
  'stats.l1': { uz: 'Yakunlangan Loyihalar', en: 'Completed Projects' },
  'stats.l2': { uz: 'Kod Satrlari', en: 'Lines of Code' },
  'stats.l3': { uz: 'Intensiv Tajriba', en: 'Years of Learning' },
  'stats.l4': { uz: 'Lighthouse Score', en: 'Lighthouse Score' },

  // WHY
  'why.tag': { uz: 'Nima Uchun Men', en: 'Why Me' },
  'why.title': { uz: 'Nima uchun Sardor?', en: 'Why Choose Sardor?' },
  'why.desc': { uz: "Yosh bo'lsam ham, qilgan ishlarim va yondashuvim kattalardan kam emas.", en: "Even though I'm young, my work and approach are no less than seniors." },
  'why.c1t': { uz: "Tezkor O'quvchi", en: 'Fast Learner' },
  'why.c1d': { uz: "1 yil ichida HTML, CSS, SASS, Bootstrap, JavaScript va Git ni professional darajada o'zlashtirdim.", en: "In 1 year, I mastered HTML, CSS, SASS, Bootstrap, JavaScript and Git at a professional level." },
  'why.c2t': { uz: 'Clean Architecture', en: 'Clean Architecture' },
  'why.c2d': { uz: "Har bir loyihada BEM metodologiyasi, SASS 7-1 pattern va komponent asosidagi yondashuv qo'llayman.", en: "In every project I apply BEM methodology, SASS 7-1 pattern and component-based approach." },
  'why.c3t': { uz: 'Performance First', en: 'Performance First' },
  'why.c3d': { uz: "Lighthouse 95+ ball — bu mening standartim. Lazy loading, image optimization va DOM efficiency — har doim prioritet.", en: "Lighthouse 95+ score is my standard. Lazy loading, image optimization and DOM efficiency — always a priority." },
  'why.c4t': { uz: "Maqsadga Yo'naltirilgan", en: 'Goal-Oriented' },
  'why.c4d': { uz: "Kelajakdagi maqsadim — Google. Bu yo'lda har bir loyiha, har bir kod qatori buni amalga oshirishga qaratilgan.", en: "My future goal is Google. Every project and every line of code is directed toward achieving this." },
  'why.c5t': { uz: 'Mobile-First', en: 'Mobile-First' },
  'why.c5d': { uz: "Har bir loyiha avval mobile uchun ishlab chiqiladi. Responsive design — bu endi opsiya emas, balki standart.", en: "Every project is first designed for mobile. Responsive design is no longer optional, it's the standard." },
  'why.c6t': { uz: 'Problem Solver', en: 'Problem Solver' },
  'why.c6d': { uz: "Muammolarni ijodiy hal qilaman. Har bir UI challenge — bu yangi narsa o'rganish imkoniyati.", en: "I solve problems creatively. Every UI challenge is an opportunity to learn something new." },

  // FEATURED
  'feat.tag': { uz: "Tanlangan Ishlar", en: "Featured Work" },
  'feat.title': { uz: "So'nggi Loyihalar", en: "Recent Projects" },
  'feat.all': { uz: "Barchasi →", en: "View All →" },
  'feat.p1': { uz: "Responsive e-commerce UI dynamic product loading va REST API integratsiya bilan.", en: "Responsive e-commerce UI with dynamic product loading and REST API integration." },
  'feat.p2': { uz: "Real-time analytics dashboard Chart.js va CSS Grid asosida qurilgan.", en: "Real-time analytics dashboard built with Chart.js and CSS Grid." },

  // CTA
  'cta.tag': { uz: "Birgalikda ishlaylik", en: "Let's work together" },
  'cta.title': { uz: "Kelajak birga quriladi", en: "The Future is Built Together" },
  'cta.desc': { uz: "Loyihangiz uchun yosh, energiyali va professional frontend developer kerakmi? Men shu erdaman.", en: "Looking for a young, energetic and professional frontend developer for your project? I'm right here." },
  'cta.contact': { uz: "📩 Bog'lanish", en: "📩 Contact Me" },
  'cta.projects': { uz: "🗂️ Barcha Loyihalar", en: "🗂️ See All Projects" },

  // ABOUT
  'about.tag': { uz: 'Men Haqimda', en: 'About Me' },
  'about.p1': { uz: "Men 12 yoshli IT sohasi bo'yicha ta'lim olayotgan ambitious frontend developeriman. 1 yil davomida intensiv ravishda HTML5, CSS3, SASS, Bootstrap va JavaScript ni o'rganib, 20 dan ortiq real web loyihalarni muvaffaqiyatli yakunladim.", en: "I am a 12-year-old ambitious frontend developer studying in the IT field. Over 1 year of intensive learning of HTML5, CSS3, SASS, Bootstrap and JavaScript, I have successfully completed more than 20 real web projects." },
  'about.p2': { uz: "Mening kelajakdagi asosiy maqsadim — Google Software Engineer bo'lish. Bu yo'lda har kuni yangi texnologiyalar o'rganib, clean architecture va performance optimization bo'yicha chuqur bilim orttirmoqdaman.", en: "My main goal for the future is to become a Google Software Engineer. On this path, I learn new technologies every day and gain deep knowledge in clean architecture and performance optimization." },
  'about.p3': { uz: "Hozirgi kunda React, TypeScript va zamonaviy web texnologiyalarni o'rganmoqdaman. Mening yondashuvim — performance-first, clean code, scalable architecture.", en: "Currently I am learning React, TypeScript and modern web technologies. My approach — performance-first, clean code, scalable architecture." },
  'about.f1': { uz: "Tug'ilgan yil", en: "Born" },
  'about.f2': { uz: "Manzil", en: "Location" },
  'about.f3': { uz: "Ta'lim", en: "Education" },
  'about.f4': { uz: "Holat", en: "Status" },
  'about.f5': { uz: "Til", en: "Languages" },
  'about.f6': { uz: "Maqsad", en: "Goal" },
  'about.f1v': { uz: "2012 (12 yosh)", en: "2012 (Age 12)" },
  'about.f2v': { uz: "O'zbekiston", en: "Uzbekistan" },
  'about.f3v': { uz: "IT sohasida 1 yildan beri", en: "1 Year in IT Field" },
  'about.f4v': { uz: "Open to opportunities", en: "Open to opportunities" },
  'about.f5v': { uz: "O'zbek, Rus, English", en: "Uzbek, Russian, English" },
  'about.f6v': { uz: "Google Software Engineer", en: "Google Software Engineer" },

  // PROJECTS
  'proj.tag': { uz: "Amaliy Ishlar", en: "Case Studies" },
  'proj.title': { uz: "Mening Loyihalarim", en: "My Projects" },
  'proj.desc': { uz: "Har bir loyiha — muammo → yechim → natija formatida taqdim etiladi. Bu oddiy portfolio emas, bu real engineering tajriba.", en: "Each project is presented in problem → solution → result format. This is not just a portfolio, it's real engineering experience." },
  'proj.all': { uz: "Barchasi", en: "All" },
  'proj.problem': { uz: "🔴 Muammo (Problem)", en: "🔴 Problem" },
  'proj.solution': { uz: "🔵 Yechim (Solution)", en: "🔵 Solution" },
  'proj.result': { uz: "🟢 Natija (Result)", en: "🟢 Result" },
  'proj.live': { uz: "🌐 Live Demo", en: "🌐 Live Demo" },
  'proj.code': { uz: "💻 Manba Kod", en: "💻 Source Code" },

  // BLOG
  'blog.tag': { uz: "Maqolalar", en: "Articles" },
  'blog.title': { uz: "Bilim va Tajriba", en: "Knowledge & Experience" },
  'blog.desc': { uz: "Real loyihalardan o'rganilgan engineering insights, best practices va texnik qo'llanmalar.", en: "Engineering insights, best practices and technical guides learned from real projects." },
  'blog.back': { uz: "← Blog ga qaytish", en: "← Back to Blog" },
  'blog.read': { uz: "O'qish →", en: "Read →" },
  'blog.featured': { uz: "Tanlangan", en: "Featured" },
  'blog.author': { uz: "Frontend Developer · 12 yosh · Google ga intiluvchi", en: "Frontend Developer · Age 12 · Aspiring Googler" },

  // CONTACT
  'contact.tag': { uz: "Aloqa", en: "Contact" },
  'contact.title': { uz: "Menga Yozing", en: "Get In Touch" },
  'contact.hero.title': { uz: "Birgalikda ajoyib narsa quraylik", en: "Let's Build Something Exceptional Together" },
  'contact.hero.sub': { uz: "Loyihangiz uchun yosh, energiyali va professional frontend developer kerakmi? Men bu erdaman. Keling, gaplashamiz! 🚀", en: "Looking for a young, energetic and professional frontend developer? I'm right here. Let's talk! 🚀" },
  'contact.info': { uz: "Har qanday savol, taklif yoki hamkorlik takliflari uchun menga murojaat qilishingiz mumkin. Odatda 24 soat ichida javob beraman.", en: "Feel free to reach out for any questions, suggestions or collaboration proposals. I usually reply within 24 hours." },
  'contact.form.title': { uz: "Xabar Yuborish", en: "Send a Message" },
  'contact.form.sub': { uz: "Formani to'ldiring, tez orada javob beraman.", en: "Fill the form and I'll get back to you soon." },
  'contact.name': { uz: "Ismingiz", en: "Your Name" },
  'contact.email': { uz: "Email", en: "Email" },
  'contact.subject': { uz: "Mavzu", en: "Subject" },
  'contact.message': { uz: "Xabar", en: "Message" },
  'contact.send': { uz: "📩 Xabar Yuborish", en: "📩 Send Message" },
  'contact.sent': { uz: "✅ Xabar yuborildi! Tez orada javob beraman.", en: "✅ Message sent! I'll reply soon." },
  'contact.avail': { uz: "Hozir mavjudman", en: "Currently Available" },
  'contact.avail.desc': { uz: "Freelance loyihalar, part-time hamkorlik va amaliyot imkoniyatlari uchun ochiqman. Keling, birgalikda ajoyib narsa yarataylik!", en: "Open for freelance projects, part-time collaboration and internship opportunities. Let's create something amazing together!" },
  'contact.reply': { uz: "Javob vaqti", en: "Response Time" },
  'contact.reply.val': { uz: "24 soat ichida", en: "Within 24 hours" },

  // FAQ
  'faq.tag': { uz: "Savol-Javob", en: "FAQ" },
  'faq.title': { uz: "Ko'p So'raladigan Savollar", en: "Frequently Asked Questions" },
  'faq.q1': { uz: "Qanday loyihalar qilasiz?", en: "What kind of projects do you do?" },
  'faq.a1': { uz: "Landing pages, e-commerce sites, admin dashboards, portfolio sites, corporate websites va boshqa frontend loyihalar.", en: "Landing pages, e-commerce sites, admin dashboards, portfolio sites, corporate websites and other frontend projects." },
  'faq.q2': { uz: "Narxlar qanday?", en: "How much do you charge?" },
  'faq.a2': { uz: "Loyiha murakkabligiga qarab. Oddiy landing page dan to murakkab web applicationgacha. Narx muzokarali.", en: "Depends on the project complexity. From a simple landing page to complex web applications. Price is negotiable." },
  'faq.q3': { uz: "Qancha vaqt oladi?", en: "How long does it take?" },
  'faq.a3': { uz: "Oddiy sayt 1-2 hafta, murakkab loyihalar 3-6 hafta. Aniq muddat loyiha tahlilidan keyin aniqlanadi.", en: "A simple site takes 1-2 weeks, complex projects 3-6 weeks. The exact timeline is determined after project analysis." },
  'faq.q4': { uz: "12 yoshga ishonsa bo'ladimi?", en: "Can a 12-year-old be trusted?" },
  'faq.a4': { uz: "Mening 20+ loyiha va real natijalarim gapiradi. Yosh — bu muammo emas, bu energiya va yangi yondashuv demak.", en: "My 20+ projects and real results speak for themselves. Age is not a problem, it means energy and fresh perspective." },

  // FOOTER
  'footer.text': { uz: "Sardor Nurillayev tomonidan ❤️ bilan yaratildi", en: "Designed & Built with ❤️ by Sardor Nurillayev" },
  'footer.role': { uz: "Frontend Developer", en: "Frontend Developer" },
  'footer.dream': { uz: "🎯 Maqsad: Google", en: "🎯 Dream: Google" },

  // SKILLS
  'skills.tag': { uz: "Ko'nikmalar", en: "Skills" },
  'skills.title': { uz: "Texnik Ko'nikmalar", en: "Technical Skills" },
  'skills.desc': { uz: "Bir yillik intensiv o'rganish natijasida qo'lga kiritilgan professional ko'nikmalar.", en: "Professional skills acquired through one year of intensive learning." },
  'skills.core': { uz: "Asosiy Stack", en: "Core Stack" },
  'skills.eng': { uz: "Engineering", en: "Engineering" },
  'skills.tools': { uz: "Vositalar", en: "Tools" },

  // TIMELINE
  'tl.tag': { uz: "Sayohat", en: "Journey" },
  'tl.title': { uz: "Mening Yo'lim", en: "My Path" },
  'tl.desc': { uz: "IT sohasiga kirib kelganimdan bugungi kungacha bo'lgan o'sish yo'lim.", en: "My growth journey from entering the IT field to today." },

  // TOOLBOX
  'tool.tag': { uz: "Asboblar", en: "Toolbox" },
  'tool.title': { uz: "Ishlatadigan Vositalar", en: "Tools I Use" },

  // PHILOSOPHY
  'phil.tag': { uz: "Falsafa", en: "Philosophy" },
  'phil.title': { uz: "Engineering Falsafam", en: "My Engineering Philosophy" },
};

const Ctx = createContext<AppCtx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('uz');
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
    } else {
      root.removeAttribute('data-theme');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(p => p === 'dark' ? 'light' : 'dark');

  const t = (key: string): string => {
    const entry = translations[key];
    if (!entry) return key;
    return entry[lang] || key;
  };

  return (
    <Ctx.Provider value={{ lang, setLang, theme, toggleTheme, t }}>
      {children}
    </Ctx.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
