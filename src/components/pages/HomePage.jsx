import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

export default function HomePage({ onNavigate }) {
  return (
    <section
      aria-label="Accueil"
      className="relative grid h-full w-full grid-rows-[1fr_auto_1fr] items-center justify-items-center overflow-hidden bg-[#fbfbfd] px-6 text-center sm:px-10"
    >
      {/* Halo ambiant ultra-discret */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[min(76vw,620px)] w-[min(92vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,113,227,0.075),rgba(110,92,230,0.035)_45%,transparent_72%)] blur-3xl"
        aria-hidden="true"
      />

      {/* Ligne supérieure : alignée vers le bas pour équilibrer le centre exact */}
      <div className="relative flex items-end justify-center self-end pb-5 sm:pb-7">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/85 px-3.5 py-1.5 text-[11.5px] font-medium tracking-[0.01em] text-[#6e6e73] shadow-[0_1px_4px_rgba(0,0,0,0.03)] backdrop-blur-md sm:text-[12px]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#0071e3]" />
          <span>{PROFILE.availability}</span>
          <span className="text-black/20">·</span>
          <span>{PROFILE.location}</span>
        </motion.div>
      </div>

      {/* Ligne centrale : le nom est mathématiquement centré verticalement et horizontalement */}
      <div className="relative w-full max-w-[1000px]">
        <motion.h1
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.06, ease: EASE }}
          className="text-gradient-ink select-none text-[clamp(3.1rem,11.5vw,7.4rem)] leading-[0.98] font-semibold tracking-[-0.048em]"
        >
          {PROFILE.brand}
        </motion.h1>
      </div>

      {/* Ligne inférieure : alignée vers le haut pour préserver le centrage absolu du nom */}
      <div className="relative flex h-full w-full flex-col items-center justify-between self-start pt-5 pb-7 sm:pt-7 sm:pb-9">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
          className="flex flex-col items-center"
        >
          <p className="max-w-[440px] text-[clamp(1rem,2.4vw,1.3rem)] leading-[1.4] font-medium tracking-[-0.02em] text-[#1d1d1f]/80">
            {PROFILE.role}
          </p>
          <p className="mt-2.5 hidden max-w-[420px] text-[14px] leading-[1.55] text-[#6e6e73] sm:block">
            {PROFILE.tagline}
          </p>

          <div className="mt-7 flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate(3)}
              className="group inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-6 py-3 text-[14px] font-medium text-white transition-all hover:bg-[#0077ed] hover:shadow-[0_10px_28px_-8px_rgba(0,113,227,0.45)] active:scale-[0.97]"
            >
              <span>Voir les projets</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.div>

        <motion.button
          type="button"
          onClick={() => onNavigate(1)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-[#6e6e73] transition-colors hover:text-[#1d1d1f]"
        >
          <span>Découvrir</span>
          <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
        </motion.button>
      </div>
    </section>
  );
}
