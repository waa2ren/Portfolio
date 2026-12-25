import { motion } from 'framer-motion';
import { Code, Monitor, Palette, Terminal } from 'lucide-react';
import { SKILLS } from '../../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

const ICON_MAP = {
  html: Code,
  css: Palette,
  windows: Monitor,
  ubuntu: Terminal,
};

const ACCENT_MAP = {
  amber: 'bg-[#ff9f0a]/12 text-[#b86900]',
  blue: 'bg-[#0071e3]/10 text-[#0071e3]',
  indigo: 'bg-[#5e5ce6]/10 text-[#5e5ce6]',
  emerald: 'bg-[#34c759]/12 text-[#1b8736]',
};

export default function SkillsPage() {
  return (
    <section
      aria-label="Compétences"
      className="flex h-full w-full items-center justify-center overflow-y-auto bg-[#f5f5f7] px-5 py-16 no-scrollbar sm:px-10 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[820px]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-center"
        >
          <p className="text-[12px] font-semibold tracking-[0.06em] text-[#0071e3] uppercase">
            03 · Compétences
          </p>
          <h2 className="mt-2 text-[clamp(1.85rem,4.8vw,3rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-[#1d1d1f]">
            Mes compétences.
          </h2>
          <p className="mx-auto mt-2.5 max-w-[460px] text-[14px] leading-[1.55] text-[#6e6e73] sm:text-[15.5px]">
            Les outils et systèmes que j’utilise au quotidien dans ma formation et mes projets.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5">
          {SKILLS.map((skill, index) => {
            const Icon = ICON_MAP[skill.id] || Code;
            return (
              <motion.article
                key={skill.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 + index * 0.06, ease: EASE }}
                className="flex flex-col justify-between rounded-[26px] border border-black/[0.05] bg-white p-6 apple-shadow-soft transition-transform duration-300 hover:-translate-y-0.5 sm:rounded-[28px] sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${ACCENT_MAP[skill.accent]}`}
                  >
                    <Icon className="h-5.5 w-5.5" strokeWidth={1.8} />
                  </div>
                  <span className="rounded-full border border-black/[0.06] bg-[#f5f5f7] px-3 py-1 text-[11px] font-medium text-[#6e6e73]">
                    {skill.category}
                  </span>
                </div>

                <div className="mt-6">
                  <h3 className="text-[24px] leading-tight font-semibold tracking-[-0.025em] text-[#1d1d1f] sm:text-[26px]">
                    {skill.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#6e6e73]">
                    {skill.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
