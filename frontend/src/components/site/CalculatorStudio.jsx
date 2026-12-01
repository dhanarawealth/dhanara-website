import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { usePrefs } from "@/context/Prefs";
import { CALCS } from "@/lib/calculators";
import { SectionHead, Reveal } from "./Reveal";
import { CalcPanel } from "./CalcPanel";

const Pill = ({ c, active, onClick }) => {
  const { t } = usePrefs();
  return (
    <button onClick={onClick} data-testid={`calc-tab-${c.id}`} aria-pressed={active}
      className={`relative shrink-0 h-10 px-4 rounded-full text-sm font-bold whitespace-nowrap transition-colors duration-200 ${active ? "text-accent-foreground" : "text-mute hover:text-ink"}`}>
      {active && <motion.span layoutId="calc-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
      <span className="relative">{t(c.name)}</span>
    </button>
  );
};

export const CalculatorStudio = () => {
  const { t } = usePrefs();
  const [active, setActive] = useState("sip");
  const [more, setMore] = useState(false);
  const [vals, setVals] = useState(() => Object.fromEntries(CALCS.map((c) => [c.id, { ...c.d }])));
  const calc = CALCS.find((c) => c.id === active);
  const setValue = (k, v) => setVals((p) => ({ ...p, [active]: { ...p[active], [k]: v } }));

  return (
    <section id="calculators" data-testid="calculator-studio" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHead id="calculators" eyebrow={t("st_eyebrow")} title={t("st_title")} sub={t("st_sub")} />
        <Reveal>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex-1 min-w-0 overflow-x-auto no-scrollbar rounded-full border border-line bg-surface p-1" data-lenis-prevent-wheel>
              <div className="flex gap-1 w-max">
                {CALCS.slice(0, 6).map((c) => <Pill key={c.id} c={c} active={active === c.id} onClick={() => setActive(c.id)} />)}
              </div>
            </div>
            <button onClick={() => setMore((m) => !m)} data-testid="calc-more-tools-btn" aria-expanded={more}
              className="shrink-0 inline-flex h-12 items-center gap-1.5 rounded-full border border-dashed border-line px-4 text-sm font-bold text-ink hover:border-accent hover:text-accent transition-colors duration-200">
              {more ? <Minus size={15} /> : <Plus size={15} />}<span className="hidden sm:inline">{more ? t("less") : t("more")}</span>
            </button>
          </div>
          <AnimatePresence initial={false}>
            {more && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden" data-testid="calc-bonus-tabs">
                <div className="flex gap-1 overflow-x-auto no-scrollbar pb-3">
                  {CALCS.slice(6).map((c) => (
                    <div key={c.id} className="rounded-full border border-line bg-surface p-1 shrink-0"><Pill c={c} active={active === c.id} onClick={() => setActive(c.id)} /></div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <motion.div key={active} initial={{ opacity: 0.4, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mt-4">
            <CalcPanel calc={calc} values={vals[active]} setValue={setValue} />
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
};
