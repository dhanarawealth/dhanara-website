import { sipFV, sipFactor, stepUpFV, swp, ppfFV, inr, inrShort, pct } from "./finance";

const f = (key, min, max, step, unit, label) => ({ key, min, max, step, unit, label: label || `f_${key}` });
const AMT = (k, min, max, step, label) => f(k, min, max, step, "₹", label);
const RATE = f("rate", 1, 30, 0.1, "%");
const YRS = f("years", 1, 40, 1, "yrs");
const yearly = (years, fn) => Array.from({ length: years + 1 }, (_, t) => ({ x: t, ...fn(t) }));

export const CALCS = [
  {
    id: "sip", name: "c_sip", fields: [AMT("sip", 100, 500000, 100), RATE, YRS], d: { sip: 10000, rate: 12.5, years: 15 },
    run: ({ sip, rate, years }) => {
      const fv = sipFV(sip, rate, years), inv = sip * years * 12;
      return {
        results: [["r_invested", inr(inv)], ["r_returns", inr(fv - inv)], ["r_value", inr(fv)]], short: inrShort(fv),
        series: yearly(years, (t) => ({ a: sipFV(sip, rate, t), b: sip * 12 * t })), sa: "s_value", sb: "s_invested",
      };
    },
  },
  {
    id: "stepup", name: "c_stepup", fields: [AMT("sip", 100, 500000, 100), f("step", 1, 50, 1, "%"), RATE, YRS],
    d: { sip: 10000, step: 10, rate: 12.5, years: 15 },
    run: ({ sip, step, rate, years }) => {
      const { fv, inv, last } = stepUpFV(sip, rate, years, step);
      return {
        results: [["r_lastsip", inr(last)], ["r_invested", inr(inv)], ["r_returns", inr(fv - inv)], ["r_value", inr(fv)]], short: inrShort(fv),
        series: yearly(years, (t) => { const s = stepUpFV(sip, rate, t, step); return { a: s.fv, b: s.inv }; }), sa: "s_value", sb: "s_invested",
      };
    },
  },
  {
    id: "delay", name: "c_delay", fields: [AMT("sip", 100, 500000, 100), RATE, YRS, f("delay", 1, 20, 1, "yrs")],
    d: { sip: 10000, rate: 12.5, years: 20, delay: 5 },
    run: ({ sip, rate, years, delay }) => {
      const today = sipFV(sip, rate, years), late = sipFV(sip, rate, Math.max(0, years - delay));
      return {
        results: [["r_today", inr(today)], ["r_delayed", inr(late)], ["r_cost", inr(today - late)]], short: inrShort(today - late),
        series: yearly(years, (t) => ({ a: sipFV(sip, rate, t), b: t <= delay ? 0 : sipFV(sip, rate, t - delay) })), sa: "s_today", sb: "s_delayed",
      };
    },
  },
  {
    id: "lumpsum", name: "c_lumpsum", fields: [AMT("lump", 1000, 10000000, 1000), RATE, YRS], d: { lump: 100000, rate: 12, years: 10 },
    run: ({ lump, rate, years }) => {
      const fv = lump * Math.pow(1 + rate / 100, years);
      return {
        results: [["r_invested", inr(lump)], ["r_returns", inr(fv - lump)], ["r_value", inr(fv)]], short: inrShort(fv),
        series: yearly(years, (t) => ({ a: lump * Math.pow(1 + rate / 100, t), b: lump })), sa: "s_value", sb: "s_invested",
      };
    },
  },
  {
    id: "goal", name: "c_goal", fields: [AMT("target", 100000, 100000000, 10000), RATE, YRS], d: { target: 5000000, rate: 12, years: 15 },
    run: ({ target, rate, years }) => {
      const req = target / sipFactor(rate, years), inv = req * years * 12;
      return {
        results: [["r_target", inr(target)], ["r_invested", inr(inv)], ["r_returns", inr(target - inv)], ["r_reqsip", inr(req)]], short: inr(req),
        series: yearly(years, (t) => ({ a: sipFV(req, rate, t), b: req * 12 * t })), sa: "s_value", sb: "s_invested",
      };
    },
  },
  {
    id: "swp", name: "c_swp", fields: [AMT("corpus", 100000, 100000000, 10000), AMT("wd", 500, 1000000, 500), f("rate", 1, 30, 0.1, "%"), YRS],
    d: { corpus: 5000000, wd: 30000, rate: 8, years: 20 },
    run: ({ corpus, wd, rate, years }) => {
      const s = swp(corpus, wd, rate, years);
      return {
        results: [["r_corpus", inr(corpus)], ["r_withdrawn", inr(s.withdrawn)], ["r_months", `${s.active} / ${s.n}`], ["r_final", inr(s.bal)]], short: inrShort(s.bal),
        series: s.series, sa: "s_balance", sb: "s_withdrawn",
      };
    },
  },
  {
    id: "cagr", name: "c_cagr", fields: [AMT("initial", 1000, 10000000, 1000), AMT("final", 1000, 100000000, 1000), YRS],
    d: { initial: 100000, final: 250000, years: 7 },
    run: ({ initial, final, years }) => {
      const c = Math.pow(final / initial, 1 / years) - 1;
      return {
        results: [["r_invested", inr(initial)], ["r_gain", inr(final - initial)], ["r_abs", pct(((final - initial) / initial) * 100)], ["r_cagr", pct(c * 100)]], short: pct(c * 100),
        series: yearly(years, (t) => ({ a: initial * Math.pow(1 + c, t), b: initial })), sa: "s_value", sb: "s_invested",
      };
    },
  },
  {
    id: "inflation", name: "c_inflation", fields: [AMT("cost", 1000, 100000000, 1000), f("infl", 1, 15, 0.1, "%"), YRS],
    d: { cost: 1000000, infl: 6, years: 15 },
    run: ({ cost, infl, years }) => {
      const g = (t) => Math.pow(1 + infl / 100, t), fc = cost * g(years);
      return {
        results: [["r_present", inr(cost)], ["r_increase", inr(fc - cost)], ["r_power", inr(100000 / g(years))], ["r_future", inr(fc)]], short: inrShort(fc),
        series: yearly(years, (t) => ({ a: cost * g(t), b: cost })), sa: "s_cost", sb: "s_present",
      };
    },
  },
  {
    id: "elss", name: "c_elss", fields: [AMT("annual", 500, 150000, 500), f("rate", 1, 30, 0.1, "%", "f_elssrate"), f("years", 3, 40, 1, "yrs")],
    d: { annual: 150000, rate: 12, years: 15 },
    run: ({ annual, rate, years }) => {
      const e = sipFV(annual / 12, rate, years), p = ppfFV(annual, years);
      return {
        results: [["r_invested", inr(annual * years)], ["r_ppf", inr(p)], ["r_diff", inr(e - p)], ["r_elss", inr(e)]], short: inrShort(e), note: "elss_note",
        series: yearly(years, (t) => ({ a: sipFV(annual / 12, rate, t), b: ppfFV(annual, t) })), sa: "s_elss", sb: "s_ppf",
      };
    },
  },
];
