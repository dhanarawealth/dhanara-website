import { useId } from "react";

const smooth = (pts) =>
  pts.reduce((d, [x, y], k) => {
    if (k === 0) return `M${x},${y}`;
    const [px, py] = pts[k - 1];
    const cx = (px + x) / 2;
    return `${d} C${cx},${py} ${cx},${y} ${x},${y}`;
  }, "");

export const AreaChart = ({ series, la, lb, endLabel, startLabel, h = 230, testid }) => {
  const gid = useId().replace(/:/g, "");
  const W = 600, pl = 14, pr = 14, pt = 22, pb = 34;
  const safe = series?.length > 1 ? series : [{ a: 0, b: 0 }, { a: 0, b: 0 }];
  const max = Math.max(1, ...safe.map((s) => Math.max(s.a, s.b)));
  const n = safe.length - 1;
  const X = (k) => pl + (k / n) * (W - pl - pr);
  const Y = (v) => pt + (1 - v / max) * (h - pt - pb);
  const line = (key) => smooth(safe.map((s, k) => [X(k), Y(s[key])]));
  const area = `${line("a")} L${X(n)},${h - pb} L${X(0)},${h - pb} Z`;

  return (
    <div data-testid={testid} className="w-full overflow-hidden">
      <svg viewBox={`0 0 ${W} ${h}`} className="w-full h-auto block" role="img" aria-label={`${la} vs ${lb}`}>
        <defs>
          <linearGradient id={`g${gid}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1={pl} x2={W - pr} y1={pt + g * (h - pt - pb)} y2={pt + g * (h - pt - pb)} stroke="var(--line)" strokeDasharray="3 6" />
        ))}
        <line x1={pl} x2={W - pr} y1={h - pb} y2={h - pb} stroke="var(--line)" />
        <path d={area} fill={`url(#g${gid})`} />
        <path d={line("b")} fill="none" stroke="var(--mute)" strokeWidth="1.6" strokeDasharray="5 5" />
        <path d={line("a")} fill="none" stroke="var(--accent)" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx={X(n)} cy={Y(safe[n].a)} r="5" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2.5" />
        <text x={pl} y={h - 10} fontSize="13" fill="var(--mute)" className="font-num">{startLabel}</text>
        <text x={W - pr} y={h - 10} fontSize="13" fill="var(--mute)" textAnchor="end" className="font-num">{endLabel}</text>
      </svg>
      <div className="flex flex-wrap gap-x-5 gap-y-1 mt-2 text-xs font-medium text-mute">
        <span className="inline-flex items-center gap-2"><span className="h-2 w-4 rounded-full bg-accent" />{la}</span>
        <span className="inline-flex items-center gap-2"><span className="h-0 w-4 border-t-2 border-dashed border-mute" />{lb}</span>
      </div>
    </div>
  );
};
