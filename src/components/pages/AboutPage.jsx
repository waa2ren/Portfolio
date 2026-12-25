import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

export default function AboutPage({ onNavigate }) {
  return (
    <section
      aria-label="À propos"
      className="relative flex h-full w-full items-center justify-center overflow-y-auto bg-black px-5 py-16 text-white no-scrollbar sm:px-10 sm:py-20"
    >
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,113,227,0.14),rgba(94,92,230,0.06)_45%,transparent_72%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex w-full max-w-[980px] flex-col items-center gap-7 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="w-full max-w-[540px] lg:col-span-6 lg:max-w-none">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="text-[12px] font-semibold tracking-[0.06em] text-[#2997ff] uppercase"
          >
            02 · À propos
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.05, ease: EASE }}
            className="text-gradient-silver mt-2.5 text-[clamp(1.9rem,5vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.035em]"
          >
            Apprendre par la pratique.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
            className="mt-4 text-[14.5px] leading-[1.6] text-[#a1a1a6] sm:text-[15.5px]"
          >
            {PROFILE.bioShort}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
            className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3"
          >
            {PROFILE.bioPrinciples.map((principle) => (
              <div
                key={principle.title}
                className="rounded-2xl border border-white/[0.09] bg-white/[0.04] p-3.5 sm:p-4"
              >
                <div className="text-[13px] font-semibold text-white">{principle.title}</div>
                <p className="mt-1 hidden text-[11.5px] leading-[1.45] text-[#a1a1a6] sm:block">
                  {principle.text}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.1] pt-5 text-[13px] text-[#a1a1a6]"
          >
            <div>
              <span className="font-semibold text-white">BTS SIO SLAM</span> · René Descartes
            </div>
            <div>
              <span className="font-semibold text-white">Web &amp; Systèmes</span> · HTML, CSS, Windows, Ubuntu
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14, ease: EASE }}
          className="w-full max-w-[540px] lg:col-span-6 lg:max-w-none"
        >
          <div className="overflow-hidden rounded-[24px] border border-white/[0.12] bg-[#111114] sm:rounded-[28px]">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={PROFILE.aboutImage}
                alt={PROFILE.aboutImageAlt}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-center lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate(2)}
              className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2997ff] transition-opacity hover:opacity-80"
            >
              <span>Voir mes compétences</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
