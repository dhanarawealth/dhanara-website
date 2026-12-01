import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, CheckCircle2, Landmark, CalendarClock } from "lucide-react";
import { usePrefs } from "@/context/Prefs";
import { WA_HERO } from "@/lib/links";
import { CtaButton } from "./Navbar";
import { Reveal } from "./Reveal";
import { LogoMark, Wordmark } from "./Logo";

const Row = ({ icon: Icon, l, v }) => (
  <div className="flex items-center gap-3 py-3 border-b border-white/10 last:border-0">
    <Icon size={16} className="text-[#10B981] shrink-0" />
    <div className="min-w-0">
      <div className="text-[12px] text-slate-400">{l}</div>
      <div className="font-num text-[13px] font-semibold text-white whitespace-nowrap">{v}</div>
    </div>
  </div>
);

const PhoneGraphic = () => (
  <div data-testid="sip-confirmation-graphic" className="w-[270px] sm:w-[290px] rounded-[40px] border border-white/15 bg-[#05080F] p-3 shadow-[0_40px_100px_-30px_rgba(16,185,129,0.55)]">
    <div className="rounded-[30px] bg-[#0E1626] px-5 pt-4 pb-6 overflow-hidden">
      <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-white/15" />
      <div className="flex items-center gap-2"><LogoMark size={26} /><Wordmark w={84} dark /></div>
      <div className="mt-6 grid place-items-center">
        <motion.div initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.3 }}
          className="grid h-16 w-16 place-items-center rounded-full bg-[#10B981]/15 ring-8 ring-[#10B981]/10">
          <CheckCircle2 size={34} className="text-[#10B981]" />
        </motion.div>
        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#10B981] px-3 py-1 text-xs font-bold text-[#03140D]"><span className="h-1.5 w-1.5 rounded-full bg-[#03140D] animate-pulse" />SIP Active</div>
        <div className="mt-3 font-num text-3xl font-semibold text-white">₹5,000<span className="text-base text-slate-400">/mo</span></div>
      </div>
      <div className="mt-5 rounded-2xl bg-white/[0.04] px-4">
        <Row icon={Landmark} l="Payment" v="Direct Bank-to-AMC" />
        <Row icon={CalendarClock} l="Next instalment" v="5th of every month" />
      </div>
      <div className="mt-4 h-11 rounded-full bg-[#10B981] grid place-items-center text-sm font-bold text-[#03140D]">View Portfolio</div>
    </div>
  </div>
);

export const FinalCta = () => {
  const { t } = usePrefs();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const rot = useTransform(scrollYProgress, [0, 1], [-6, 4]);

  return (
    <section ref={ref} data-testid="final-cta" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="relative rounded-[32px] overflow-hidden bg-[#0B1220] text-white grid lg:grid-cols-2">
            <div className="relative z-10 p-8 sm:p-14 flex flex-col justify-center">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#10B981]">DHANARA WEALTH • ARN-375223</div>
              <h2 className="mt-5 font-display font-extrabold text-3xl sm:text-5xl leading-[1.08]">{t("final_title")}</h2>
              <p className="mt-5 text-base md:text-lg text-slate-300 max-w-md">{t("final_sub")}</p>
              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <CtaButton testid="final-cta-btn" size="lg" className="!bg-[#10B981] !text-[#03140D]" />
                <a href={WA_HERO} target="_blank" rel="noopener noreferrer" data-testid="final-whatsapp-btn" className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/20 px-7 font-bold hover:border-[#10B981] hover:text-[#10B981] transition-colors duration-200">
                  <MessageCircle size={18} /> {t("ask_wa")}
                </a>
              </div>
            </div>
            <div className="relative min-h-[520px] lg:min-h-[560px] grid place-items-center overflow-hidden">
              <div className="absolute inset-0 grid-bg opacity-20" />
              <div className="absolute h-[380px] w-[380px] rounded-full" style={{ background: "radial-gradient(circle, rgba(16,185,129,0.3), transparent 65%)" }} />
              <motion.div style={{ y, rotate: rot }} className="relative"><PhoneGraphic /></motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
