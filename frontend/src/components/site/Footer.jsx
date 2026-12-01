import { usePrefs } from "@/context/Prefs";
import { WA_NAV, TEL, PHONE, goTo } from "@/lib/links";
import { Logo } from "./Logo";

const FACTS = [["Entity", "DHANARA WEALTH"], ["ARN", "ARN-375223"], ["EUIN", "E720098"], ["Valid From", "23 Nov 2026"], ["Valid Till", "18 Nov 2029"]];
const NAV = [["calculators", "nav_calc"], ["risk-profiler", "nav_risk"], ["learn", "nav_learn"], ["faqs", "nav_faqs"]];

export const Footer = () => {
  const { t } = usePrefs();
  return (
    <footer data-testid="site-footer" className="border-t border-line bg-surface pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid lg:grid-cols-[1fr_auto] gap-10">
          <div>
            <Logo subtitle={t("subtitle")} />
            <p className="mt-3 text-sm font-semibold text-mute sm:hidden">{t("subtitle")}</p>
            <p className="mt-4 font-num text-sm font-semibold text-ink" data-testid="footer-contact">
              <a href={WA_NAV} target="_blank" rel="noopener noreferrer" data-testid="footer-whatsapp-link" className="text-accent hover:underline">WhatsApp</a>{" / "}
              <a href={TEL} data-testid="footer-call-link" className="text-accent hover:underline">Call</a>: {PHONE}
            </p>
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-mute mb-4">{t("explore")}</div>
            <ul className="space-y-2.5">{NAV.map(([id, k]) => <li key={id}><button onClick={() => goTo(id)} data-testid={`footer-nav-${id}`} className="text-sm font-semibold text-ink hover:text-accent">{t(k)}</button></li>)}</ul>
          </div>
        </div>

        <div className="mt-12 rounded-[22px] border border-line bg-surface2 p-6 sm:p-8" data-testid="mandatory-disclosures">
          <div className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{t("disclosures")}</div>
          <dl className="mt-5 grid grid-cols-2 md:grid-cols-5 gap-4">
            {FACTS.map(([l, v]) => (
              <div key={l}><dt className="text-xs font-semibold text-mute">{l}</dt><dd className="mt-1 font-num text-sm font-semibold text-ink">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-6 space-y-3 text-xs sm:text-sm leading-relaxed text-mute">
            <p><b className="text-ink">Distributor disclosure:</b> DHANARA WEALTH is an AMFI-registered Mutual Fund Distributor (ARN-375223) and does not provide investment advisory services. We distribute Regular Plans of mutual fund schemes and receive trail commission from Asset Management Companies, which forms part of the scheme's total expense ratio. Direct Plans of the same schemes carry a lower expense ratio as no distributor commission is paid, and investors may invest in Direct Plans directly with the AMC.</p>
            <p><b className="text-ink">Illustrations:</b> All calculator outputs are illustrative projections only and are not guaranteed. Scheme categories shown are generic and educational; no fund or AMC is ranked or recommended.</p>
            <p className="font-semibold text-ink">Mutual Fund investments are subject to market risks, read all scheme related documents carefully. Past performance is not indicative of future returns.</p>
          </div>
        </div>
        <p className="mt-8 text-xs text-mute">© 2026 DHANARA WEALTH. {t("rights")}</p>
      </div>
    </footer>
  );
};
