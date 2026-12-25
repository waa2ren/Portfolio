import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, X } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1];

export default function ProjectModal({
  project,
  onClose,
  onNavigate,
  showNavigation = false,
}) {
  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (showNavigation && event.key === 'ArrowRight') onNavigate('next');
      if (showNavigation && event.key === 'ArrowLeft') onNavigate('prev');
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onNavigate, showNavigation]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/55 p-0 backdrop-blur-md sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[920px] flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl sm:rounded-[32px]"
          >
            {/* Barre supérieure collante */}
            <div className="flex shrink-0 items-center justify-between border-b border-black/[0.06] bg-white/85 px-5 py-3.5 backdrop-blur-xl sm:px-7">
              <div className="flex items-center gap-2.5 text-[12px] font-medium text-[#6e6e73]">
                <span className="text-[#0071e3]">{project.category}</span>
                <span>·</span>
                <span className="tabular-nums">{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f5f5f7] text-[#1d1d1f] transition-colors hover:bg-black/[0.1]"
                aria-label="Fermer l’étude de cas"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Contenu scrollable */}
            <div className="overflow-y-auto">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#f5f5f7]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="p-6 sm:p-10">
                <div className="max-w-[680px]">
                  <h2
                    id="project-modal-title"
                    className="text-[clamp(1.9rem,4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-[#1d1d1f]"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-2 text-[17px] font-medium text-[#6e6e73] sm:text-[19px]">
                    {project.subtitle}
                  </p>
                </div>

                {/* Métadonnées */}
                <dl className="mt-8 grid grid-cols-2 gap-4 rounded-2xl bg-[#f5f5f7] p-5 sm:grid-cols-4 sm:gap-6">
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.04em] text-[#6e6e73] uppercase">
                      Client
                    </dt>
                    <dd className="mt-1 text-[13.5px] font-semibold text-[#1d1d1f]">
                      {project.client}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.04em] text-[#6e6e73] uppercase">
                      Rôle
                    </dt>
                    <dd className="mt-1 text-[13.5px] font-semibold text-[#1d1d1f]">
                      {project.role}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.04em] text-[#6e6e73] uppercase">
                      Durée
                    </dt>
                    <dd className="mt-1 text-[13.5px] font-semibold text-[#1d1d1f]">
                      {project.duration}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.04em] text-[#6e6e73] uppercase">
                      Année
                    </dt>
                    <dd className="mt-1 tabular-nums text-[13.5px] font-semibold text-[#1d1d1f]">
                      {project.year}
                    </dd>
                  </div>
                </dl>

                {/* Métriques clés */}
                <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-black/[0.06] bg-white px-3 py-4 text-center sm:p-5"
                    >
                      <div className="tabular-nums text-[22px] font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-[28px]">
                        {metric.value}
                      </div>
                      <div className="mt-1 text-[11px] leading-snug text-[#6e6e73] sm:text-[12px]">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Récit éditorial */}
                <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
                  <div>
                    <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-[#1d1d1f]">
                      Le défi
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#6e6e73]">
                      {project.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-[#1d1d1f]">
                      L’approche
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#6e6e73]">
                      {project.solution}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-[#1d1d1f]">
                      L’impact
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#6e6e73]">
                      {project.outcome}
                    </p>
                  </div>
                </div>

                {/* Livrables & Stack */}
                <div className="mt-10 grid grid-cols-1 gap-8 border-t border-black/[0.06] pt-8 md:grid-cols-2">
                  <div>
                    <h3 className="text-[13px] font-semibold text-[#1d1d1f]">Livrables</h3>
                    <ul className="mt-3 space-y-2.5">
                      {project.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#3a3a40]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0071e3]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[13px] font-semibold text-[#1d1d1f]">
                      Technologies &amp; outils
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-black/[0.08] bg-[#f5f5f7] px-3.5 py-1.5 text-[12.5px] font-medium text-[#1d1d1f]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation bas de modale (affichée uniquement s'il y a plusieurs projets) */}
            {showNavigation && (
              <div className="flex shrink-0 items-center justify-between border-t border-black/[0.06] bg-[#fbfbfd] px-5 py-3.5 sm:px-7">
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-medium text-[#1d1d1f] transition-colors hover:bg-black/[0.05]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Précédent</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-medium text-[#1d1d1f] transition-colors hover:bg-black/[0.05]"
                >
                  <span>Suivant</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
