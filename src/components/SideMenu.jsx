import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Check,
  Code,
  Copy,
  Folder,
  Home,
  Mail,
  Menu,
  User,
  X,
} from 'lucide-react';
import { PAGES, PROFILE } from '../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

const PAGE_ICONS = {
  accueil: Home,
  'a-propos': User,
  competences: Code,
  projets: Folder,
  experiences: Briefcase,
  contact: Mail,
};

export default function SideMenu({ activeIndex, onNavigate, isDarkSurface }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const closeTimerRef = useRef(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openPanel = () => {
    clearCloseTimer();
    setIsOpen(true);
  };

  const scheduleClose = (delay = 180) => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
    }, delay);
  };

  useEffect(() => () => clearCloseTimer(), []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleSelect = (index) => {
    onNavigate(index);
    setIsOpen(false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const activePage = PAGES[activeIndex];

  return (
    <>
      {/* Zone invisible de détection au survol sur le bord droit (souris / trackpad) */}
      <div
        onMouseEnter={openPanel}
        className="fixed inset-y-0 right-0 z-40 hidden w-7 sm:block"
        aria-hidden="true"
      />

      {/* Indicateur discret permanent au bord droit — sert aussi de bouton tactile sur mobile / tablette */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            key="side-handle"
            type="button"
            onClick={() => setIsOpen(true)}
            onMouseEnter={openPanel}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.28, ease: EASE }}
            aria-label="Ouvrir le menu de navigation"
            aria-expanded={isOpen}
            className={`fixed top-1/2 right-2.5 z-40 flex -translate-y-1/2 flex-col items-center gap-2 rounded-full border px-1.5 py-3 backdrop-blur-xl transition-all duration-300 hover:scale-[1.04] active:scale-[0.96] sm:right-4 ${
              isDarkSurface
                ? 'border-white/[0.14] bg-white/[0.08] text-white/85 hover:bg-white/[0.14]'
                : 'border-black/[0.08] bg-white/75 text-[#1d1d1f]/80 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.12)] hover:bg-white'
            }`}
          >
            {/* Points de progression verticaux ultra-discrets */}
            <span className="flex flex-col items-center gap-1.5" aria-hidden="true">
              {PAGES.map((page, idx) => {
                const active = idx === activeIndex;
                return (
                  <span
                    key={page.id}
                    className={`rounded-full transition-all duration-300 ${
                      active
                        ? 'h-4 w-1 bg-[#0071e3]'
                        : isDarkSurface
                          ? 'h-1 w-1 bg-white/30'
                          : 'h-1 w-1 bg-black/20'
                    }`}
                  />
                );
              })}
            </span>

            {/* Icône discrète particulièrement claire sur mobile / tactile */}
            <span
              className={`mt-1 flex h-5 w-5 items-center justify-center rounded-full sm:hidden ${
                isDarkSurface ? 'bg-white/10 text-white' : 'bg-black/[0.06] text-[#1d1d1f]'
              }`}
            >
              <Menu className="h-3 w-3" />
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Voile léger cliquable pour refermer sur tactile / clic extérieur */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="side-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Panneau latéral coulissant à droite */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            key="side-panel"
            onMouseEnter={clearCloseTimer}
            onMouseLeave={() => scheduleClose(180)}
            initial={{ x: '100%', opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.6 }}
            transition={{ duration: 0.36, ease: EASE }}
            aria-label="Menu de navigation latéral"
            className={`fixed inset-y-3 right-3 z-50 flex w-[min(82vw,296px)] flex-col justify-between overflow-hidden rounded-[28px] border p-5 shadow-[0_24px_70px_-16px_rgba(0,0,0,0.28)] sm:inset-y-4 sm:right-4 sm:p-6 ${
              isDarkSurface
                ? 'apple-glass-panel-dark border-white/[0.12] text-white'
                : 'apple-glass-panel-light border-black/[0.08] text-[#1d1d1f]'
            }`}
          >
            {/* En-tête du panneau */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-semibold tracking-tight ${
                    isDarkSurface ? 'bg-white text-[#1d1d1f]' : 'bg-[#1d1d1f] text-white'
                  }`}
                >
                  {PROFILE.shortMark}
                </span>
                <div className="leading-tight">
                  <div className="text-[12.5px] font-semibold tracking-[-0.01em]">
                    Navigation
                  </div>
                  <div
                    className={`tabular-nums text-[11px] ${
                      isDarkSurface ? 'text-white/55' : 'text-[#6e6e73]'
                    }`}
                  >
                    {activePage.number} / {String(PAGES.length).padStart(2, '0')}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Fermer le menu"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                  isDarkSurface
                    ? 'bg-white/10 text-white hover:bg-white/18'
                    : 'bg-black/[0.05] text-[#1d1d1f] hover:bg-black/[0.1]'
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Liste des pages */}
            <nav className="my-auto flex flex-col gap-1.5 py-6" aria-label="Sections du portfolio">
              {PAGES.map((page, index) => {
                const isActive = index === activeIndex;
                const Icon = PAGE_ICONS[page.id] || Home;
                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => handleSelect(index)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`group relative flex items-center justify-between rounded-2xl px-3 py-2.5 text-left transition-colors ${
                      isActive
                        ? isDarkSurface
                          ? 'text-white'
                          : 'text-[#1d1d1f]'
                        : isDarkSurface
                          ? 'text-white/65 hover:bg-white/[0.06] hover:text-white'
                          : 'text-[#6e6e73] hover:bg-black/[0.04] hover:text-[#1d1d1f]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="sideMenuActivePill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className={`absolute inset-0 rounded-2xl ${
                          isDarkSurface
                            ? 'bg-white/[0.12] ring-1 ring-white/[0.14]'
                            : 'bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.05]'
                        }`}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-3.5">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105 ${
                          isActive
                            ? isDarkSurface
                              ? 'bg-[#2997ff]/20 text-[#2997ff]'
                              : 'bg-[#0071e3]/12 text-[#0071e3]'
                            : isDarkSurface
                              ? 'bg-white/[0.06] text-white/60 group-hover:bg-white/[0.12] group-hover:text-white'
                              : 'bg-black/[0.04] text-[#6e6e73] group-hover:bg-[#0071e3]/10 group-hover:text-[#0071e3]'
                        }`}
                      >
                        <Icon className="h-[17px] w-[17px]" strokeWidth={isActive ? 2 : 1.7} />
                      </span>
                      <span
                        className={`text-[15.5px] tracking-[-0.015em] ${
                          isActive ? 'font-semibold' : 'font-medium'
                        }`}
                      >
                        {page.label}
                      </span>
                    </span>
                    <span
                      className={`relative z-10 pr-1 tabular-nums text-[11px] font-medium transition-colors ${
                        isActive
                          ? isDarkSurface
                            ? 'text-[#2997ff]'
                            : 'text-[#0071e3]'
                          : isDarkSurface
                            ? 'text-white/30 group-hover:text-white/60'
                            : 'text-black/25 group-hover:text-black/50'
                      }`}
                    >
                      {page.number}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Pied du panneau */}
            <div
              className={`space-y-3 border-t pt-4 ${
                isDarkSurface ? 'border-white/[0.1]' : 'border-black/[0.08]'
              }`}
            >
              <div className="flex items-center gap-2 text-[11.5px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0071e3]" />
                <span className={isDarkSurface ? 'text-white/75' : 'text-[#6e6e73]'}>
                  {PROFILE.availability}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-[12.5px] font-medium transition-colors ${
                  isDarkSurface
                    ? 'bg-white/[0.08] text-white hover:bg-white/[0.14]'
                    : 'bg-black/[0.04] text-[#1d1d1f] hover:bg-black/[0.08]'
                }`}
              >
                <span className="truncate">{PROFILE.email}</span>
                {copied ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#34c759]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 opacity-60" />
                )}
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
