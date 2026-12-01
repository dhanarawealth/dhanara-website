import { usePrefs } from "@/context/Prefs";
import { CATEGORIES } from "@/lib/content";
import { SectionHead, Reveal } from "./Reveal";

const Meter = ({ lv }) => (
  <div className="flex gap-1" aria-hidden>
    {[1, 2, 3, 4, 5, 6].map((k) => <span key={k} className={`h-1.5 w-5 rounded-full ${k <= lv ? "bg-accent" : "bg-line"}`} />)}
  </div>
);

export const LearnCompare = () => {
  const { t, lang } = usePrefs();
  return (
    <section id="learn" data-testid="learn-section" className="py-20 sm:py-28 bg-surface2 border-y border-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHead id="learn" eyebrow={t("learn_eyebrow")} title={t("learn_title")} sub={t("learn_sub")} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES[lang].map((c, k) => (
            <Reveal key={c.t} delay={(k % 3) * 0.07} className="h-full">
              <article data-testid={`category-card-${k}`} className="card h-full rounded-[22px] p-6 flex flex-col hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-num text-xs font-semibold text-mute">0{k + 1}</span>
                  <Meter lv={c.lv} />
                </div>
                <h3 className="mt-6 font-display font-bold text-xl text-ink">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute flex-1">{c.d}</p>
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-4 text-xs">
                  <div><div className="font-semibold text-mute">{t("riskometer")}</div><div className="mt-1 font-bold text-ink">{c.r}</div></div>
                  <div><div className="font-semibold text-mute">{t("horizon")}</div><div className="mt-1 font-bold text-ink">{c.h}</div></div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
