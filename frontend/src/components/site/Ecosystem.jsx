import { BadgeCheck, Workflow, Database, Landmark, Asterisk, Compass, MessageCircle, ArrowRight } from "lucide-react";
import { usePrefs } from "@/context/Prefs";
import { WA_START, goTo } from "@/lib/links";
import { Reveal } from "./Reveal";

const ICONS = [BadgeCheck, Workflow, Database, Landmark];

export const EcosystemStrip = () => {
  const { t } = usePrefs();
  return (
    <section data-testid="ecosystem-strip" className="relative border-y border-line bg-surface">
      <Reveal className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4">
        {["eco1", "eco2", "eco3", "eco4"].map((k, idx) => {
          const Icon = ICONS[idx];
          return (
            <div key={k} data-testid={`ecosystem-item-${idx}`} className={`flex items-center gap-3 px-5 sm:px-8 py-6 ${idx % 2 === 0 ? "border-r" : ""} ${idx < 2 ? "border-b lg:border-b-0" : ""} lg:border-r last:border-r-0 border-line`}>
              <Icon size={20} className="text-accent shrink-0" />
              <span className="text-sm font-bold text-ink leading-snug">{t(k)}</span>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
};

export const GuideBanner = () => {
  const { t } = usePrefs();
  return (
    <section data-testid="guide-banner" className="pt-12 sm:pt-16">
      <Reveal className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="card rounded-[24px] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8 overflow-hidden">
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-soft text-accent"><Compass size={20} /></span>
            <div className="min-w-0">
              <h3 data-testid="guide-banner-title" className="font-display font-bold text-lg sm:text-xl text-ink leading-snug">{t("gb_title")}</h3>
              <p className="mt-1 text-sm text-mute">{t("gb_sub")}</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button onClick={() => goTo("risk-profiler")} data-testid="guide-banner-quiz-btn"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-bold text-accent-foreground whitespace-nowrap hover:brightness-110 active:scale-[0.98] transition-[filter,transform] duration-200">
              {t("gb_quiz")} <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
            <a href={WA_START} target="_blank" rel="noopener noreferrer" data-testid="guide-banner-whatsapp-btn"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-bold text-ink whitespace-nowrap hover:border-accent hover:text-accent transition-colors duration-200">
              <MessageCircle size={16} /> {t("ask_wa")}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export const Marquee = () => {
  const { t } = usePrefs();
  const words = t("mq");
  const row = [...words, ...words];
  return (
    <section aria-hidden className="py-14 sm:py-20 overflow-hidden" data-testid="editorial-marquee">
      <div className="marquee-track flex w-max items-center gap-8 sm:gap-12">
        {[...row, ...row].map((w, k) => (
          <span key={k} className="flex items-center gap-8 sm:gap-12 whitespace-nowrap">
            <span className={`font-display font-extrabold text-5xl sm:text-7xl tracking-[-0.03em] ${k % 2 ? "stroke-text" : "text-ink"}`}>{w}</span>
            <Asterisk size={36} className="text-accent shrink-0" />
          </span>
        ))}
      </div>
    </section>
  );
};
