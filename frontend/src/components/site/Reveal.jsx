import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, className = "", y = 28 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const SectionHead = ({ eyebrow, title, sub, id }) => (
  <Reveal className="max-w-3xl mb-12 sm:mb-16">
    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-accent mb-5">
      <span className="h-px w-8 bg-accent" />
      {eyebrow}
    </div>
    <h2 data-testid={`${id}-title`} className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] text-ink">{title}</h2>
    {sub && <p className="mt-5 text-base md:text-lg text-mute max-w-2xl">{sub}</p>}
  </Reveal>
);
