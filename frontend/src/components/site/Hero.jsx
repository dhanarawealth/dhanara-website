import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check, MessageCircle, ShieldCheck } from "lucide-react";
import { usePrefs } from "@/context/Prefs";
import { CtaButton } from "./Navbar";
import { HeroPreview } from "./HeroPreview";
import { WA_HERO } from "@/lib/links";

const ease = [0.22, 1, 0.36, 1];

export const Hero = () => {
  const { t, lang } = usePrefs();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const ringRot = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const lines = [t("hero_l1"), t("hero_l2"), t("hero_l3")];

  return (
    <section id="top" ref={ref} data-testid="hero-section" className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-70 pointer-events-none" />
      <motion.div style={{ y: glowY }} className="absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full pointer-events-none" aria-hidden>
        <div className="h-full w-full rounded-full" style={{ background: "radial-gradient(circle, var(--accent-soft) 0%, transparent 65%)" }} />
      </motion.div>
      <motion.svg style={{ rotate: ringRot }} viewBox="0 0 400 400" className="absolute -left-40 top-40 w-[420px] opacity-60 pointer-events-none hidden md:block" aria-hidden>
        <circle cx="200" cy="200" r="180" fill="none" stroke="var(--line)" strokeDasharray="2 10" />
        <circle cx="200" cy="200" r="130" fill="none" stroke="var(--line)" />
      </motion.svg>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1.12fr_0.88fr] gap-12 lg:gap-16 items-center">
        <div className="min-w-0">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}
            data-testid="hero-status-pill"
            className="inline-flex items-start sm:items-center gap-2 rounded-2xl sm:rounded-full border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-mute max-w-full">
            <span className="relative mt-1 sm:mt-0 flex h-2 w-2 shrink-0"><span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-60" /><span className="relative h-2 w-2 rounded-full bg-accent" /></span>
            <span>{t("hero_pill")}</span>
          </motion.div>

          <h1 data-testid="hero-headline" className="mt-7 font-display font-extrabold text-[2.5rem] leading-[1.04] sm:text-6xl lg:text-[3.9rem] text-ink">
            {lines.map((l, idx) => (
              <span key={`${lang}-${idx}`} className="block overflow-hidden pb-[0.1em]">
                <motion.span className={`block ${idx === 2 ? "text-accent" : ""}`} initial={{ y: "110%" }} animate={{ y: "0%" }}
                  transition={{ duration: 1, delay: 0.15 + idx * 0.13, ease }}>{l}</motion.span>
              </span>
            ))}
          </h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease }}
            data-testid="hero-subheadline" className="mt-6 text-base md:text-lg text-mute max-w-xl leading-relaxed">{t("hero_sub")}</motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.75, ease }} className="mt-9 flex flex-col sm:flex-row gap-3">
            <CtaButton testid="hero-cta-btn" size="lg" />
            <a href={WA_HERO} target="_blank" rel="noopener noreferrer" data-testid="hero-whatsapp-btn"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-line bg-surface px-7 font-bold text-ink hover:border-accent hover:text-accent transition-colors duration-200">
              <MessageCircle size={18} /> {t("ask_wa")}
            </a>
          </motion.div>

          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.95 }} className="mt-8 flex flex-wrap gap-x-6 gap-y-3" data-testid="hero-checks">
            {["chk1", "chk2", "chk3"].map((k) => (
              <li key={k} className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-soft text-accent"><Check size={13} strokeWidth={3} /></span>{t(k)}
              </li>
            ))}
          </motion.ul>
          <div className="mt-8 inline-flex items-center gap-2 text-xs font-medium text-mute"><ShieldCheck size={14} className="text-accent" /> DHANARA WEALTH • ARN-375223 • EUIN: E720098</div>
        </div>

        <HeroPreview />
      </div>
    </section>
  );
};
