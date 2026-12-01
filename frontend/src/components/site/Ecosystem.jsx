import { BadgeCheck, Workflow, Database, Landmark, Asterisk } from "lucide-react";
import { usePrefs } from "@/context/Prefs";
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
