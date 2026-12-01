import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { usePrefs } from "@/context/Prefs";
import { FAQS } from "@/lib/content";
import { SectionHead, Reveal } from "./Reveal";

export const Faqs = () => {
  const { t, lang } = usePrefs();
  return (
    <section id="faqs" data-testid="faqs-section" className="py-20 sm:py-28 bg-surface2 border-y border-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[0.75fr_1.25fr] gap-10 lg:gap-16">
        <SectionHead id="faqs" eyebrow={t("faq_eyebrow")} title={t("faq_title")} />
        <Reveal>
          <Accordion type="single" collapsible defaultValue="q0" className="card rounded-[22px] px-5 sm:px-8">
            {FAQS[lang].map(([q, a], k) => (
              <AccordionItem key={k} value={`q${k}`} className="border-line last:border-b-0">
                <AccordionTrigger data-testid={`faq-trigger-${k}`} className="py-5 text-left font-display text-base sm:text-lg font-bold text-ink hover:no-underline">{q}</AccordionTrigger>
                <AccordionContent className="pb-5 text-sm sm:text-base leading-relaxed text-mute">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
};
