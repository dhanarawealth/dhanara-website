import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sun, Moon, Menu, X, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { usePrefs } from "@/context/Prefs";
import { Logo } from "./Logo";
import { ONBOARD, WA_NAV, TEL, goTo } from "@/lib/links";

const LINKS = [["calculators", "nav_calc"], ["risk-profiler", "nav_risk"], ["learn", "nav_learn"], ["faqs", "nav_faqs"]];

export const MobileBar = () => (
  <div data-testid="mobile-sticky-bar" className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-line bg-[var(--glass)] backdrop-blur-xl px-4 py-3 flex items-center gap-2">
    <CtaButton testid="mobile-bar-cta-btn" className="flex-1 h-11" />
    <a href={WA_NAV} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" data-testid="mobile-bar-whatsapp-link" className="h-11 w-11 grid place-items-center rounded-full border border-line bg-surface text-accent"><MessageCircle size={18} /></a>
    <a href={TEL} aria-label="Call +91 91237 15005" data-testid="mobile-bar-call-link" className="h-11 w-11 grid place-items-center rounded-full border border-line bg-surface text-ink"><Phone size={17} /></a>
  </div>
);

const LangToggle = () => {
  const { lang, setLang } = usePrefs();
  return (
    <div className="flex items-center h-9 p-0.5 rounded-full border border-line bg-surface text-xs font-bold" data-testid="lang-toggle">
      {[["en", "EN"], ["hi", "हिंदी"]].map(([k, l]) => (
        <button key={k} onClick={() => setLang(k)} data-testid={`lang-${k}-btn`} aria-pressed={lang === k}
          className={`relative h-8 px-2.5 rounded-full transition-colors duration-200 ${lang === k ? "text-accent-foreground" : "text-mute hover:text-ink"}`}>
          {lang === k && <motion.span layoutId="lang-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
          <span className="relative">{l}</span>
        </button>
      ))}
    </div>
  );
};

const ThemeToggle = () => {
  const { theme, toggleTheme, t } = usePrefs();
  const dark = theme === "dark";
  return (
    <button onClick={toggleTheme} data-testid="theme-toggle-btn" aria-label={dark ? t("light") : t("dark")}
      className="h-9 w-9 grid place-items-center rounded-full border border-line bg-surface text-ink hover:border-accent transition-colors duration-200">
      <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.35 }}>
        {dark ? <Moon size={16} /> : <Sun size={16} />}
      </motion.span>
    </button>
  );
};

export const CtaButton = ({ testid, className = "", size = "md" }) => {
  const { t } = usePrefs();
  const s = size === "lg" ? "h-14 px-7 text-base" : "h-10 px-5 text-sm";
  return (
    <a href={ONBOARD} target="_blank" rel="noopener noreferrer" data-testid={testid}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-accent text-accent-foreground font-bold whitespace-nowrap shadow-[0_10px_30px_-10px_var(--accent)] hover:brightness-110 active:scale-[0.98] transition-[filter,transform] duration-200 ${s} ${className}`}>
      {t("cta")}
      <ArrowUpRight size={size === "lg" ? 20 : 16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
};

export const Navbar = () => {
  const { t } = usePrefs();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  const nav = (id) => { setOpen(false); goTo(id); };

  return (
    <header data-testid="site-header" className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color] duration-300 border-b ${scrolled || open ? "bg-[var(--glass)] backdrop-blur-xl border-line" : "bg-transparent border-transparent"}`}>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-[72px] flex items-center justify-between gap-3">
        <button onClick={() => nav("top")} data-testid="nav-logo" className="min-w-0 text-left"><Logo subtitle={t("subtitle")} /></button>
        <nav className="hidden xl:flex items-center gap-0.5">
          {LINKS.map(([id, k]) => (
            <button key={id} onClick={() => nav(id)} data-testid={`nav-${id}`} className="px-2.5 py-2 text-sm whitespace-nowrap font-semibold text-mute hover:text-ink transition-colors duration-200">{t(k)}</button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
          <a href={WA_NAV} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" data-testid="nav-whatsapp-link"
            className="hidden sm:grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-mute hover:text-accent hover:border-accent transition-colors duration-200">
            <MessageCircle size={16} />
          </a>
          <CtaButton testid="nav-cta-btn" className="hidden lg:inline-flex" />
          <button onClick={() => setOpen((o) => !o)} data-testid="mobile-menu-btn" aria-label="Menu" className="xl:hidden h-9 w-9 grid place-items-center rounded-full border border-line bg-surface text-ink">
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="xl:hidden overflow-hidden border-t border-line" data-testid="mobile-menu">
            <div className="px-5 py-5 flex flex-col gap-1">
              <p className="text-xs font-semibold text-mute mb-2 sm:hidden">{t("subtitle")}</p>
              {LINKS.map(([id, k]) => (
                <button key={id} onClick={() => nav(id)} data-testid={`mobile-nav-${id}`} className="text-left py-3 text-lg font-display font-bold text-ink border-b border-line">{t(k)}</button>
              ))}
              <div className="flex gap-2 mt-4">
                <CtaButton testid="mobile-cta-btn" className="flex-1" />
                <a href={WA_NAV} target="_blank" rel="noopener noreferrer" data-testid="mobile-whatsapp-link" className="h-10 w-10 grid place-items-center rounded-full border border-line text-accent"><MessageCircle size={18} /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
