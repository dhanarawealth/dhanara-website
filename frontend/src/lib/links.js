export const ONBOARD = "https://dhanara.creso.in/onboard";
export const PHONE = "+91 91237 15005";
export const TEL = "tel:+919123715005";
export const WA_NAV = "https://wa.me/919123715005?text=Hi%20Dhanara%2C%20I%20want%20to%20start%20my%20mutual%20fund%20investment%20journey";
export const WA_HERO = "https://wa.me/919123715005?text=Hi%20Dhanara%2C%20I%20have%20a%20question%20about%20starting%20a%20SIP";
export const WA_START = "https://wa.me/919123715005?text=Hi%20Dhanara%2C%20I%20am%20new%20to%20mutual%20funds%20and%20need%20help%20getting%20started";
export const SCORES = "https://scores.sebi.gov.in/";
export const SMART_ODR = "https://smartodr.in/";

export const goTo = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80 });
  else el.scrollIntoView({ behavior: "smooth" });
};
