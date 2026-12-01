export const LOGO_SQUARE = "https://customer-assets-eiarnc6j.emergentagent.net/job_dhanara-wealth--86ser4k8/artifacts/bec5511da4366f0e_12521A50-8D43-40EA-8F4D-77FF7C68B570%202.PNG";
export const LOGO_WIDE = "https://customer-assets-eiarnc6j.emergentagent.net/job_dhanara-wealth--86ser4k8/artifacts/08719380e6c6b2c4_BA679F4E-CD86-4E97-ACA0-1282F4156AC5%202.webp";

export const LogoMark = ({ size = 34, className = "" }) => (
  <span className={`relative inline-block shrink-0 overflow-hidden rounded-[22%] bg-[#0B1E3A] ${className}`} style={{ width: size, height: size }}>
    <img src={LOGO_SQUARE} alt="" crossOrigin="anonymous" className="absolute inset-0 h-full w-full max-w-none object-cover scale-[1.08]" />
  </span>
);

export const WordmarkFilters = () => (
  <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
    <defs>
      <filter id="dh-wm-light" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 -1.35 0 1.3" />
      </filter>
      <filter id="dh-wm-dark" colorInterpolationFilters="sRGB">
        <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 -1.35 0 1.3" result="a" />
        <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 -10 10 0 0.5" result="w" />
        <feComposite in="w" in2="a" operator="in" result="wa" />
        <feMerge><feMergeNode in="a" /><feMergeNode in="wa" /></feMerge>
      </filter>
    </defs>
  </svg>
);

export const Wordmark = ({ w = 132, dark = false }) => (
  <span className="relative block overflow-hidden" style={{ width: w, height: w * 0.19 }} role="img" aria-label="Dhanara">
    <img src={LOGO_WIDE} alt="Dhanara" crossOrigin="anonymous"
      className={`absolute max-w-none ${dark ? "" : "[filter:url(#dh-wm-light)] dark:[filter:url(#dh-wm-dark)]"}`}
      style={{ width: w / 0.74, left: -(w / 0.74) * 0.135, top: -(w / 0.74 / 3) * 0.29, ...(dark ? { filter: "url(#dh-wm-dark)" } : {}) }} />
  </span>
);

export const Logo = ({ subtitle, showSub = true }) => (
  <div className="flex items-center sm:items-start gap-2.5 min-w-0">
    <LogoMark size={32} />
    <div className="leading-none min-w-0">
      <span className="sm:hidden"><Wordmark w={130} /></span>
      <span className="hidden sm:block"><Wordmark w={168} /></span>
      {showSub && <div className="hidden sm:block mt-1 text-[12px] font-medium text-mute whitespace-nowrap">{subtitle}</div>}
    </div>
  </div>
);
