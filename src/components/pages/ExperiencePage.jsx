import { motion } from 'framer-motion';
import { EXPERIENCE } from '../../data/portfolio';

const EASE = [0.22, 1, 0.36, 1];

export default function ExperiencePage() {
  return (
    <section
      aria-label="Expériences"
      className="relative flex h-full w-full items-center justify-center overflow-y-auto bg-[#050507] px-5 py-16 text-white no-scrollbar sm:px-10 sm:py-20"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(94,92,230,0.12),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[820px]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-8 text-center sm:mb-10"
        >
          <p className="text-[12px] font-semibold tracking-[0.06em] text-[#2997ff] uppercase">
            05 · Expériences
          </p>
          <h2 className="text-gradient-silver mt-2 text-[clamp(1.85rem,4.8vw,3rem)] leading-[1.08] font-semibold tracking-[-0.035em]">
            Mon parcours.
          </h2>
        </motion.div>

        <div className="divide-y divide-white/[0.08] overflow-hidden rounded-[26px] border border-white/[0.1] bg-[#111114]/90 px-6 py-2 sm:rounded-[30px] sm:px-9">
          {EXPERIENCE.map((item, index) => (
            <motion.article
              key={`${item.role}-${item.period}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 + index * 0.08, ease: EASE }}
              className="grid grid-cols-1 gap-1.5 py-6 sm:grid-cols-12 sm:gap-6 sm:py-8"
            >
              <div className="tabular-nums text-[12.5px] font-medium text-[#86868b] sm:col-span-4 sm:pt-0.5 sm:text-[13.5px]">
                {item.period}
              </div>
              <div className="sm:col-span-8">
                <h3 className="text-[17px] leading-[1.3] font-semibold tracking-[-0.015em] text-white sm:text-[19px]">
                  {item.role}
                </h3>
                <p className="mt-1 text-[13.5px] font-medium text-[#2997ff] sm:text-[14px]">
                  {item.company}
                </p>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#a1a1a6] sm:text-[14px]">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
