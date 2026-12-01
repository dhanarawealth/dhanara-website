export const mRate = (r) => r / 12 / 100;
export const effRate = (r) => Math.pow(1 + r / 100, 1 / 12) - 1;

export function sipFV(P, r, years) {
  const i = effRate(r);
  const n = Math.round(years * 12);
  if (n <= 0) return 0;
  if (i === 0) return P * n;
  return Math.round(P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i));
}

export const sipFactor = (r, years) => {
  const i = effRate(r);
  const n = Math.round(years * 12);
  return i === 0 ? n : ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
};

export function stepUpFV(P, r, years, s) {
  const i = effRate(r);
  const n = years * 12;
  let fv = 0;
  let inv = 0;
  let last = P;
  for (let y = 1; y <= years; y++) {
    const Py = P * Math.pow(1 + s / 100, y - 1);
    last = Py;
    for (let m = 0; m < 12; m++) {
      fv += Py * Math.pow(1 + i, n - ((y - 1) * 12 + m));
      inv += Py;
    }
  }
  return { fv: Math.round(fv), inv, last };
}

export function swp(C, W, r, years) {
  const i = mRate(r);
  const n = years * 12;
  let bal = C;
  let withdrawn = 0;
  let active = 0;
  const series = [{ x: 0, a: C, b: 0 }];
  for (let m = 1; m <= n; m++) {
    if (bal >= W) {
      bal = (bal - W) * (1 + i);
      withdrawn += W;
      active++;
    } else {
      withdrawn += bal;
      bal = 0;
    }
    if (m % 12 === 0) series.push({ x: m / 12, a: bal, b: withdrawn });
  }
  return { bal, withdrawn, active, n, series };
}

export const ppfFV = (A, years, rate = 7.1) => {
  const g = 1 + rate / 100;
  return A * ((Math.pow(g, years) - 1) / (rate / 100)) * g;
};

export const inr = (v) => "₹" + Math.round(v || 0).toLocaleString("en-IN");

export const inrShort = (v) => {
  const a = Math.abs(v || 0);
  if (a >= 1e7) return "₹" + (v / 1e7).toFixed(2) + " Cr";
  if (a >= 1e5) return "₹" + (v / 1e5).toFixed(2) + " L";
  return inr(v);
};

export const pct = (v) => (Number.isFinite(v) ? v.toFixed(2) : "0.00") + "%";
