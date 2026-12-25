import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { PAGES, PROFILE, PROJECTS } from './data/portfolio';
import SideMenu from './components/SideMenu';
import ProjectModal from './components/ProjectModal';
import HomePage from './components/pages/HomePage';
import AboutPage from './components/pages/AboutPage';
import SkillsPage from './components/pages/SkillsPage';
import ProjectsPage from './components/pages/ProjectsPage';
import ExperiencePage from './components/pages/ExperiencePage';
import ContactPage from './components/pages/ContactPage';

const EASE = [0.22, 1, 0.36, 1];

function getInitialIndex() {
  if (typeof window === 'undefined') return 0;
  const hash = window.location.hash.replace('#', '').trim();
  const found = PAGES.findIndex((page) => page.id === hash);
  return found >= 0 ? found : 0;
}

const pageVariants = {
  enter: (direction) => ({
    opacity: 0,
    y: direction >= 0 ? 34 : -34,
    scale: 0.99,
  }),
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
  exit: (direction) => ({
    opacity: 0,
    y: direction >= 0 ? -28 : 28,
    scale: 0.99,
  }),
};

export default function App() {
  const [activeIndex, setActiveIndex] = useState(getInitialIndex);
  const [direction, setDirection] = useState(1);
  const [selectedProject, setSelectedProject] = useState(null);

  const lockRef = useRef(false);
  const touchStartYRef = useRef(null);

  const navigateTo = useCallback((nextIndex) => {
    setActiveIndex((current) => {
      const clamped = Math.max(0, Math.min(PAGES.length - 1, nextIndex));
      if (clamped === current) return current;
      setDirection(clamped > current ? 1 : -1);
      window.history.replaceState(null, '', `#${PAGES[clamped].id}`);
      return clamped;
    });
  }, []);

  const stepPage = useCallback(
    (delta) => {
      if (lockRef.current || selectedProject) return;
      lockRef.current = true;
      setActiveIndex((current) => {
        const next = Math.max(0, Math.min(PAGES.length - 1, current + delta));
        if (next !== current) {
          setDirection(delta > 0 ? 1 : -1);
          window.history.replaceState(null, '', `#${PAGES[next].id}`);
        }
        return next;
      });
      window.setTimeout(() => {
        lockRef.current = false;
      }, 620);
    },
    [selectedProject],
  );

  // Navigation clavier (flèches haut/bas, PageUp/PageDown, Début/Fin)
  useEffect(() => {
    const onKeyDown = (event) => {
      if (selectedProject) return;
      const tag = event.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault();
        stepPage(1);
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        stepPage(-1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        navigateTo(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        navigateTo(PAGES.length - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigateTo, selectedProject, stepPage]);

  // Navigation douce à la molette (sans défilement vertical classique)
  useEffect(() => {
    const onWheel = (event) => {
      if (selectedProject) return;
      if (Math.abs(event.deltaY) < 28) return;

      // Si l'utilisateur fait défiler à l'intérieur d'un conteneur scrollable qui a encore de la marge, on le laisse faire
      const scrollable = event.target.closest?.('section');
      if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 2) {
        const atTop = scrollable.scrollTop <= 1;
        const atBottom =
          scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 1;
        if ((event.deltaY > 0 && !atBottom) || (event.deltaY < 0 && !atTop)) {
          return;
        }
      }

      stepPage(event.deltaY > 0 ? 1 : -1);
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [selectedProject, stepPage]);

  // Navigation par glissement tactile vertical (portrait mobile / tablette)
  useEffect(() => {
    const onTouchStart = (event) => {
      if (selectedProject) return;
      const tag = event.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };

    const onTouchEnd = (event) => {
      if (selectedProject || touchStartYRef.current === null) return;
      const endY = event.changedTouches[0]?.clientY;
      if (typeof endY !== 'number') return;

      const deltaY = touchStartYRef.current - endY;
      touchStartYRef.current = null;
      if (Math.abs(deltaY) < 60) return;

      const scrollable = event.target.closest?.('section');
      if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 2) {
        const atTop = scrollable.scrollTop <= 1;
        const atBottom =
          scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 1;
        if ((deltaY > 0 && !atBottom) || (deltaY < 0 && !atTop)) {
          return;
        }
      }

      stepPage(deltaY > 0 ? 1 : -1);
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [selectedProject, stepPage]);

  const handleNavigateModal = useCallback(
    (dir) => {
      if (!selectedProject) return;
      const currentIdx = PROJECTS.findIndex((item) => item.id === selectedProject.id);
      const nextIdx =
        dir === 'next'
          ? (currentIdx + 1) % PROJECTS.length
          : (currentIdx - 1 + PROJECTS.length) % PROJECTS.length;
      setSelectedProject(PROJECTS[nextIdx]);
    },
    [selectedProject],
  );

  const activePage = PAGES[activeIndex];
  const isDarkSurface = activePage.theme === 'dark';

  const renderPage = () => {
    switch (activePage.id) {
      case 'accueil':
        return <HomePage onNavigate={navigateTo} />;
      case 'a-propos':
        return <AboutPage onNavigate={navigateTo} />;
      case 'competences':
        return <SkillsPage />;
      case 'projets':
        return <ProjectsPage onSelectProject={setSelectedProject} />;
      case 'experiences':
        return <ExperiencePage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={navigateTo} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative h-[100dvh] w-full overflow-hidden transition-colors duration-500 ${
          isDarkSurface ? 'bg-black text-white' : 'bg-[#fbfbfd] text-[#1d1d1f]'
        }`}
      >
        {/* Monogramme discret en haut à gauche (masqué sur l'accueil pour laisser le nom centré pur) */}
        <AnimatePresence>
          {activeIndex > 0 && (
            <motion.button
              type="button"
              onClick={() => navigateTo(0)}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
              aria-label="Retour à l’accueil"
              className={`fixed top-4 left-4 z-30 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] font-medium backdrop-blur-xl transition-colors sm:top-5 sm:left-6 ${
                isDarkSurface
                  ? 'border-white/[0.12] bg-white/[0.06] text-white/90 hover:bg-white/[0.12]'
                  : 'border-black/[0.08] bg-white/75 text-[#1d1d1f] hover:bg-white'
              }`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-semibold ${
                  isDarkSurface ? 'bg-white text-[#1d1d1f]' : 'bg-[#1d1d1f] text-white'
                }`}
              >
                {PROFILE.shortMark}
              </span>
              <span className="hidden sm:inline">{PROFILE.brand}</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Conteneur plein écran (1 page = 1 écran complet) */}
        <main className="relative h-full w-full overflow-hidden">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={activePage.id}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.44, ease: EASE }}
              className="h-full w-full"
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Indicateur discret en bas à gauche (page actuelle + flèches rapides) */}
        <div
          className={`fixed bottom-4 left-4 z-30 inline-flex items-center gap-1 rounded-full border px-1.5 py-1 backdrop-blur-xl transition-colors sm:bottom-5 sm:left-6 ${
            isDarkSurface
              ? 'border-white/[0.12] bg-white/[0.06] text-white/80'
              : 'border-black/[0.08] bg-white/75 text-[#6e6e73] shadow-[0_4px_16px_-6px_rgba(0,0,0,0.08)]'
          }`}
        >
          <button
            type="button"
            onClick={() => stepPage(-1)}
            disabled={activeIndex === 0}
            aria-label="Page précédente"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full transition-opacity hover:opacity-100 disabled:opacity-25"
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
          <span className="tabular-nums px-1 text-[11px] font-medium">
            {activePage.number} / {String(PAGES.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => stepPage(1)}
            disabled={activeIndex === PAGES.length - 1}
            aria-label="Page suivante"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full transition-opacity hover:opacity-100 disabled:opacity-25"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Menu latéral interactif sur le bord droit (survol souris + clic tactile) */}
        <SideMenu
          activeIndex={activeIndex}
          onNavigate={navigateTo}
          isDarkSurface={isDarkSurface}
        />

        {/* Modale d’étude de cas */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={handleNavigateModal}
          showNavigation={PROJECTS.length > 1}
        />
      </div>
    </MotionConfig>
  );
}
