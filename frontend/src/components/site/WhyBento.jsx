import { motion } from "framer-motion";
import { ScanFace, ArrowRightLeft, LayoutDashboard, Sprout, MessageCircle, CheckCheck } from "lucide-react";
import { usePrefs } from "@/context/Prefs";
import { BENTO } from "@/lib/content";
import { WA_HERO } from "@/lib/links";
import { SectionHead, Reveal } from "./Reveal";
import { LogoMark } from "./Logo";

const ICON = { kyc: ScanFace, amc: ArrowRightLeft, track: LayoutDashboard, min: Sprout };

const Tile = ({ item, delay }) => {
  const Icon = ICON[item.k];
  return (
    <Reveal delay={delay} className="md:col-span-3 h-full">
      <div data-testid={`bento-${item.k}`} className="card group h-full rounded-[24px] p-6 sm:p-7 flex flex-col justify-between gap-8 hover:-translate-y-1 transition-transform duration-300">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-soft text-accent group-hover:rotate-[-6deg] transition-transform duration-300"><Icon size={20} /></span>
        <div>
          <h3 className="font-display font-bold text-xl text-ink">{item.t}</h3>
          <p className="mt-2 text-sm leading-relaxed text-mute">{item.d}</p>
        </div>
      </div>
    </Reveal>
  );
};

const Bubble = ({ me, children, time, delay }) => (
  <motion.div initial={{ opacity: 0, y: 14, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13px] sm:text-sm leading-snug shadow-sm ${me ? "self-end rounded-tr-md bg-[#005C4B] text-white" : "self-start rounded-tl-md bg-[#1F2C34] text-slate-100"}`}>
    {children}
    <span className="mt-1 flex items-center justify-end gap-1 text-[11px] text-slate-300">{time}{me && <CheckCheck size={13} className="text-[#53BDEB]" />}</span>
  </motion.div>
);

const ChatMockup = () => (
  <div data-testid="whatsapp-chat-mockup" className="mx-auto w-full max-w-[400px] rounded-[24px] overflow-hidden border border-white/10 bg-[#0B141A] shadow-[0_30px_80px_-30px_rgba(16,185,129,0.45)]">
    <div className="flex items-center gap-3 bg-[#1F2C34] px-4 py-3">
      <LogoMark size={36} />
      <div className="min-w-0">
        <div className="text-sm font-bold text-white">Dhanara Support</div>
        <div className="text-[12px] text-[#10B981]">online</div>
      </div>
    </div>
    <div className="flex flex-col gap-2.5 px-4 py-5" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "14px 14px" }}>
      <Bubble me time="10:41" delay={0.1}>Hi, how do I start a ₹2,000 SIP?</Bubble>
      <Bubble time="10:42" delay={0.5}>Hi! Just tap Start Investing, complete 3-min paperless KYC, and set up your SIP. Happy to help!</Bubble>
      <Bubble me time="10:42" delay={0.9}>Great, doing it now. Thanks!</Bubble>
    </div>
  </div>
);

export const WhyBento = () => {
  const { t, lang } = usePrefs();
  const items = BENTO[lang];

  return (
    <section data-testid="why-section" className="py-20 sm:py-28 bg-surface2 border-y border-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHead id="why" eyebrow={t("why_eyebrow")} title={t("why_title")} sub={t("why_sub")} />
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 md:auto-rows-[minmax(230px,auto)]">
          <Reveal className="md:col-span-3 md:row-span-2">
            <div data-testid="bento-human" className="relative h-full rounded-[28px] overflow-hidden bg-[#0B1220] p-5 sm:p-8 flex flex-col gap-8">
              <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 50% at 50% 20%, rgba(16,185,129,0.18), transparent 70%)" }} />
              <div className="relative"><ChatMockup /></div>
              <div className="relative mt-auto text-white">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#10B981] px-3 py-1 text-xs font-bold text-[#03140D]"><span className="h-1.5 w-1.5 rounded-full bg-[#03140D]" />{t("human_tag")}</span>
                <h3 className="mt-4 font-display font-extrabold text-2xl sm:text-3xl leading-tight">{t("human_title")}</h3>
                <p className="mt-3 text-sm text-slate-300 max-w-md">{t("human_body")}</p>
                <a href={WA_HERO} target="_blank" rel="noopener noreferrer" data-testid="bento-whatsapp-btn" className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-[#0B1220] hover:bg-[#10B981] transition-colors duration-200">
                  <MessageCircle size={16} /> {t("ask_wa")}
                </a>
              </div>
            </div>
          </Reveal>
          {items.map((it, k) => <Tile key={it.k} item={it} delay={0.06 * ((k % 2) + 1)} />)}
        </div>
      </div>
    </section>
  );
};
