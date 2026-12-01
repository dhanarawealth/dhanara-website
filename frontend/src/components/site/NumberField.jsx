import { useEffect, useState } from "react";
import { usePrefs } from "@/context/Prefs";
import { inrShort } from "@/lib/finance";

export const NumberField = ({ label, value, onChange, min, max, step, unit, testid }) => {
  const { t } = usePrefs();
  const [text, setText] = useState(String(value));
  const [focus, setFocus] = useState(false);

  useEffect(() => {
    if (!focus) setText(String(value));
  }, [value, focus]);

  const commit = () => {
    let n = parseFloat(text);
    if (Number.isNaN(n)) n = min;
    n = Math.min(max, Math.max(min, n));
    onChange(n);
    setText(String(n));
    setFocus(false);
  };

  const typing = (e) => {
    setText(e.target.value);
    const n = parseFloat(e.target.value);
    if (!Number.isNaN(n) && n >= min && n <= max) onChange(n);
  };

  const isAmt = unit === "₹";
  const fmt = (v) => (isAmt ? inrShort(v) : unit === "%" ? `${v}%` : `${v} ${t("yrs")}`);
  const p = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

  return (
    <div data-testid={testid}>
      <div className="flex items-center justify-between gap-3 mb-3">
        <label className="text-sm font-semibold text-ink/90 text-ink">{label}</label>
        <div className="flex items-center h-10 px-3 rounded-xl border border-line bg-surface2 focus-within:border-accent transition-colors duration-200 shrink-0">
          {isAmt && <span className="font-num font-medium text-mute mr-1">₹</span>}
          <input
            type="number" inputMode="decimal" value={text} min={min} max={max} step={step}
            onFocus={() => setFocus(true)} onChange={typing} onBlur={commit}
            onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
            aria-label={label}
            data-testid={`${testid}-input`}
            className={`${isAmt ? "w-[6.5rem] sm:w-28" : "w-12"} bg-transparent text-right font-num font-semibold text-ink outline-none`}
          />
          {!isAmt && <span className="ml-1.5 font-num text-sm font-medium text-mute">{unit === "%" ? "%" : t("yrs")}</span>}
        </div>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        aria-label={`${label} slider`}
        data-testid={`${testid}-slider`}
        className="d-range" style={{ "--p": `${p}%` }}
      />
      <div className="flex justify-between mt-2 text-xs font-num text-mute">
        <span>{fmt(min)}</span>
        <span>{fmt(max)}</span>
      </div>
    </div>
  );
};
