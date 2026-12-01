export const LOGO_SQUARE = "https://customer-assets-eiarnc6j.emergentagent.net/job_dhanara-wealth--86ser4k8/artifacts/d55a3becd1c10007_12521A50-8D43-40EA-8F4D-77FF7C68B570%202.PNG";
export const LOGO_WIDE = "https://customer-assets-eiarnc6j.emergentagent.net/job_dhanara-wealth--86ser4k8/artifacts/08719380e6c6b2c4_BA679F4E-CD86-4E97-ACA0-1282F4156AC5%202.webp";

export const LogoMark = ({ size = 34, className = "" }) => (
  <span className={`relative inline-block shrink-0 overflow-hidden rounded-[22%] ${className}`} style={{ width: size, height: size }}>
    <img src={LOGO_SQUARE} alt="" crossOrigin="anonymous" className="absolute max-w-none" style={{ width: size * 1.17, height: size * 1.17, left: -size * 0.085, top: -size * 0.085 }} />
  </span>
);

export const Wordmark = ({ w = 132, dark = false }) => (
  <span className="relative block overflow-hidden" style={{ width: w, height: w * 0.19 }} role="img" aria-label="Dhanara">
    <img src={LOGO_WIDE} alt="Dhanara" crossOrigin="anonymous"
      className={`absolute max-w-none ${dark ? "" : "mix-blend-multiply dark:mix-blend-screen dark:invert dark:hue-rotate-180"}`}
      style={{ width: w / 0.74, left: -(w / 0.74) * 0.135, top: -(w / 0.74 / 3) * 0.29, ...(dark ? { filter: "invert(1) hue-rotate(180deg)", mixBlendMode: "screen" } : {}) }} />
  </span>
);

export const Logo = ({ subtitle, showSub = true }) => (
  <div className="flex items-center gap-2.5 min-w-0">
    <LogoMark />
    <div className="leading-none min-w-0">
      <Wordmark w={118} />
      {showSub && <div className="hidden sm:block mt-1.5 text-[12px] font-medium text-mute whitespace-nowrap">{subtitle}</div>}
    </div>
  </div>
);
