import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

export default function ProjectsPage({ onSelectProject }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const project = PROJECTS[activeIdx];
  const hasMultiple = PROJECTS.length > 1;

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % PROJECTS.length);
  };

  return (
    <section
      aria-label="Projets"
      className="flex h-full w-full items-center justify-center overflow-y-auto bg-[#fbfbfd] px-5 py-16 no-scrollbar sm:px-10 sm:py-20"
    >
      <div className="mx-auto flex w-full max-w-[980px] flex-col gap-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#0071e3] uppercase">
              04 · Projets
            </p>
            <h2 className="mt-1.5 text-[clamp(1.75rem,4.5vw,2.75rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-[#1d1d1f]">
              {hasMultiple ? 'Sélection choisie.' : 'Projet réalisé.'}
            </h2>
          </div>

          {hasMultiple && (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Projet précédent"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.1] bg-white text-[#1d1d1f] transition-colors hover:bg-[#f5f5f7] active:scale-95"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="tabular-nums min-w-[44px] text-center text-[12px] font-medium text-[#6e6e73]">
                {String(activeIdx + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Projet suivant"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.1] bg-white text-[#1d1d1f] transition-colors hover:bg-[#f5f5f7] active:scale-95"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.99 }}
            transition={{ duration: 0.35, ease: EASE }}
            className={`overflow-hidden rounded-[26px] border transition-colors sm:rounded-[30px] ${
              project.theme === 'dark'
                ? 'border-white/[0.1] bg-[#111114] text-white'
                : 'border-black/[0.06] bg-white text-[#1d1d1f] apple-shadow-soft'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="group grid w-full grid-cols-1 text-left lg:grid-cols-12"
              aria-label={`Ouvrir le détail du projet ${project.title}`}
            >
              <div className="overflow-hidden lg:col-span-7">
                <div className="aspect-[16/10] w-full overflow-hidden lg:h-full lg:aspect-[16/11]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between text-[11.5px] font-medium">
                    <span
                      className={project.theme === 'dark' ? 'text-[#2997ff]' : 'text-[#0071e3]'}
                    >
                      {project.category}
                    </span>
                    <span
                      className={`tabular-nums ${
                        project.theme === 'dark' ? 'text-[#a1a1a6]' : 'text-[#6e6e73]'
                      }`}
                    >
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[clamp(1.45rem,3vw,2rem)] leading-[1.12] font-semibold tracking-[-0.025em]">
                    {project.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-[13.5px] font-medium ${
                      project.theme === 'dark' ? 'text-white/75' : 'text-[#6e6e73]'
                    }`}
                  >
                    {project.subtitle}
                  </p>
                  <p
                    className={`mt-3.5 text-[13.5px] leading-[1.6] sm:text-[14px] ${
                      project.theme === 'dark' ? 'text-[#a1a1a6]' : 'text-[#6e6e73]'
                    }`}
                  >
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 space-y-5">
                  <div
                    className={`grid grid-cols-3 gap-2 border-t pt-4 ${
                      project.theme === 'dark' ? 'border-white/[0.1]' : 'border-black/[0.06]'
                    }`}
                  >
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="text-[16px] font-semibold tracking-[-0.02em] sm:text-[17px]">
                          {metric.value}
                        </div>
                        <div
                          className={`truncate text-[10.5px] ${
                            project.theme === 'dark' ? 'text-[#a1a1a6]' : 'text-[#6e6e73]'
                          }`}
                        >
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div
                    className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-medium transition-all ${
                      project.theme === 'dark'
                        ? 'bg-white text-[#1d1d1f] group-hover:bg-[#f5f5f7]'
                        : 'bg-[#0071e3] text-white group-hover:bg-[#0077ed]'
                    }`}
                  >
                    <span>Voir les détails</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </div>
            </button>
          </motion.article>
        </AnimatePresence>

        {hasMultiple && (
          <div
            className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar sm:justify-center"
            role="tablist"
            aria-label="Choisir un projet"
          >
            {PROJECTS.map((item, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-medium whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'text-[#1d1d1f]'
                      : 'text-[#6e6e73] hover:bg-black/[0.04] hover:text-[#1d1d1f]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeProjectTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full border border-black/[0.08] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                    />
                  )}
                  <span className="relative z-10">{item.title}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
