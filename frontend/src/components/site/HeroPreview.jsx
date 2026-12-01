import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Lock } from "lucide-react";
import { usePrefs } from "@/context/Prefs";
import { sipFV, inr, inrShort } from "@/lib/finance";
import { NumberField } from "./NumberField";
import { AreaChart } from "./AreaChart";

const RATE = 12.5;

export const HeroPreview = () => {
  const { t } = usePrefs();
  const [sip, setSip] = useState(10000);
  const [years, setYears] = useState(15);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 18 });

  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const leave = () => { mx.set(0); my.set(0); };

  const fv = sipFV(sip, RATE, years);
  const inv = sip * years * 12;
  const series = Array.from({ length: years + 1 }, (_, k) => ({ x: k, a: sipFV(sip, RATE, k), b: sip * 12 * k }));

  return (
    <motion.div initial={{ opacity: 0, y: 40, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="min-w-0" style={{ perspective: 1400 }}>
      <motion.div onPointerMove={move} onPointerLeave={leave} style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        data-testid="hero-preview-card" className="card relative rounded-[28px] p-5 sm:p-7 overflow-hidden">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[12px] font-bold tracking-[0.14em] text-mute">{t("pv_title")}</span>
          <span data-testid="hero-rate-badge" className="shrink-0 rounded-full bg-soft px-2.5 py-1 text-xs font-bold text-accent font-num">+12.5% p.a.</span>
        </div>
        <div className="mt-5">
          <div className="text-sm font-medium text-mute">{t("pv_projected")}</div>
          <div data-testid="hero-projected-value" className="mt-1 font-num font-semibold text-4xl sm:text-5xl tracking-tight text-ink">{inr(fv)}</div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-num">
            <span className="text-mute">{t("invested")} <b data-testid="hero-invested-value" className="text-ink font-semibold">{inrShort(inv)}</b></span>
            <span className="text-mute">{t("est_returns")} <b data-testid="hero-returns-value" className="text-accent font-semibold">{inrShort(fv - inv)}</b></span>
          </div>
        </div>
        <div className="mt-4 -mx-1">
          <AreaChart testid="hero-chart" series={series} la={t("s_value")} lb={t("s_invested")} startLabel={`0 ${t("yrs")}`} endLabel={`${years} ${t("years")}`} h={200} />
        </div>
        <div className="mt-5 space-y-5">
          <NumberField testid="hero-sip" label={t("f_sip")} value={sip} onChange={setSip} min={100} max={500000} step={100} unit="₹" />
          <NumberField testid="hero-years" label={t("f_years")} value={years} onChange={setYears} min={1} max={40} step={1} unit="yrs" />
        </div>
        <p className="mt-4 text-xs text-mute">{t("illus")}</p>
        <div className="mt-4 flex items-center gap-2.5 rounded-2xl bg-soft px-4 py-3 text-xs sm:text-sm font-semibold text-accent" data-testid="hero-trust-strip">
          <Lock size={15} className="shrink-0" /> {t("pv_trust")}
        </div>
      </motion.div>
    </motion.div>
  );
};
