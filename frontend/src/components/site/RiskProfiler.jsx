import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, RotateCcw, MessageCircle } from "lucide-react";
import { usePrefs } from "@/context/Prefs";
import { RISK, RISK_RESULT } from "@/lib/content";
import { WA_HERO } from "@/lib/links";
import { SectionHead, Reveal } from "./Reveal";
import { CtaButton } from "./Navbar";

const Result = ({ score, onReset }) => {
  const { t, lang } = usePrefs();
  const idx = score <= 8 ? 0 : score <= 11 ? 1 : 2;
  const r = RISK_RESULT[lang][idx];
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} data-testid="risk-result">
      <div className="text-xs font-bold uppercase tracking-[0.16em] text-mute">{t("your_profile")}</div>
      <div data-testid="risk-result-title" className="mt-2 font-display font-extrabold text-4xl sm:text-5xl text-accent">{r.t}</div>
      <div className="mt-5 flex gap-1.5" aria-hidden>
        {[0, 1, 2].map((k) => <span key={k} className={`h-2 flex-1 rounded-full ${k <= idx ? "bg-accent" : "bg-line"}`} />)}
      </div>
      <p className="mt-5 text-base text-ink">{r.d}</p>
      <div className="mt-6 text-sm font-semibold text-mute">{t("mix")}</div>
      <div className="mt-3 flex flex-wrap gap-2">
        {r.m.map((m) => <span key={m} className="rounded-full border border-line bg-surface2 px-3.5 py-1.5 text-sm font-semibold text-ink">{m}</span>)}
      </div>
      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <CtaButton testid="risk-cta-btn" />
        <a href={WA_HERO} target="_blank" rel="noopener noreferrer" data-testid="risk-whatsapp-btn" className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-line px-5 text-sm font-bold text-ink hover:text-accent hover:border-accent transition-colors"><MessageCircle size={15} />{t("discuss")}</a>
        <button onClick={onReset} data-testid="risk-retake-btn" className="inline-flex h-10 items-center justify-center gap-2 px-3 text-sm font-bold text-mute hover:text-ink"><RotateCcw size={15} />{t("retake")}</button>
      </div>
    </motion.div>
  );
};

export const RiskProfiler = () => {
  const { t, lang } = usePrefs();
  const [ans, setAns] = useState([]);
  const qs = RISK[lang];
  const step = ans.length;
  const done = step >= qs.length;
  const pick = (v) => setAns((a) => [...a, v]);

  return (
    <section id="risk-profiler" data-testid="risk-profiler" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
        <div className="lg:sticky lg:top-28">
          <SectionHead id="risk" eyebrow={t("risk_eyebrow")} title={t("risk_title")} sub={t("risk_sub")} />
          <p className="-mt-6 text-xs leading-relaxed text-mute max-w-md">{t("risk_disc")}</p>
        </div>
        <Reveal>
          <div className="card rounded-[28px] p-6 sm:p-9 overflow-hidden min-h-[420px]">
            <div className="h-1.5 w-full rounded-full bg-line overflow-hidden mb-8">
              <motion.div className="h-full bg-accent" animate={{ width: `${(Math.min(step, qs.length) / qs.length) * 100}%` }} transition={{ duration: 0.5 }} />
            </div>
            {done ? <Result score={ans.reduce((s, v) => s + v, 0)} onReset={() => setAns([])} /> : (
              <motion.div key={`${lang}-${step}`} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}>
                <div className="flex items-center justify-between">
                  <span className="font-num text-sm font-semibold text-mute" data-testid="risk-step">{t("q")} {step + 1} / {qs.length}</span>
                  {step > 0 && <button onClick={() => setAns((a) => a.slice(0, -1))} data-testid="risk-back-btn" className="inline-flex items-center gap-1 text-sm font-bold text-mute hover:text-ink"><ArrowLeft size={15} />{t("back")}</button>}
                </div>
                <h3 data-testid="risk-question" className="mt-4 font-display font-bold text-2xl sm:text-3xl text-ink leading-snug">{qs[step].q}</h3>
                <div className="mt-7 grid gap-3">
                  {qs[step].a.map((o, k) => (
                    <button key={o} onClick={() => pick(k + 1)} data-testid={`risk-option-${k}`}
                      className="group flex items-center gap-4 rounded-2xl border border-line bg-surface2 px-5 py-4 text-left font-semibold text-ink hover:border-accent hover:bg-soft transition-colors duration-200">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line font-num text-sm text-mute group-hover:border-accent group-hover:text-accent">{String.fromCharCode(65 + k)}</span>
                      {o}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
