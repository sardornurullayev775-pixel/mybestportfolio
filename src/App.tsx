import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Projects } from './pages/Projects';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';

function Footer() {
  const { t } = useApp();
  return (
    <footer className="footer">
      <p>
        {t('footer.text')} ·{' '}
        <span>{t('footer.role')}</span>
        {' '}·{' '}
        <span style={{ color: 'var(--purple)' }}>© {new Date().getFullYear()}</span>
        {' '}·{' '}
        <span style={{ color: 'var(--green)', fontSize: '0.75rem' }}>{t('footer.dream')}</span>
      </p>
    </footer>
  );
}

function AppInner() {
  return (
    <BrowserRouter>
      <Preloader />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
