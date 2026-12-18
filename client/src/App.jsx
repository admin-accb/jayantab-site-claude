import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import ProsePage from './pages/ProsePage.jsx';
import NotFound from './pages/NotFound.jsx';
import Speaking from './pages/Speaking.jsx';
import Books from './pages/Books.jsx';
import Conversations from './pages/Conversations.jsx';
import { pages } from './content/site.js';
import researchMd from './content/pages/research.md?raw';
import writingMd from './content/pages/writing.md?raw';
import stillCuriousMd from './content/pages/still-curious.md?raw';

// Scroll to an in-page anchor (/#contact) or to the top on page change.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) return el.scrollIntoView({ behavior: 'smooth' });
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <div className="frame">
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/research" element={<ProsePage {...pages.research} markdown={researchMd} showProfiles />} />
          <Route path="/writing" element={<ProsePage {...pages.writing} markdown={writingMd} />} />
          <Route path="/speaking" element={<Speaking />} />
          <Route path="/books" element={<Books />} />
          <Route path="/conversations" element={<Conversations />} />
          <Route path="/still-curious" element={<ProsePage {...pages.stillCurious} markdown={stillCuriousMd} />} />
          {/* Old WordPress addresses */}
          <Route path="/research-2" element={<Navigate to="/research" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
