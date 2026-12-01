import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { toast } from "sonner";
import { Download, MessageCircle, Info } from "lucide-react";
import { usePrefs } from "@/context/Prefs";
import { inr } from "@/lib/finance";
import { NumberField } from "./NumberField";
import { AreaChart } from "./AreaChart";
import { ShareCard } from "./ShareCard";

const fmtVal = (v, unit, t) => (unit === "₹" ? inr(v) : unit === "%" ? `${v}%` : `${v} ${t("yrs")}`);

const useShare = (ref, id) => {
  const [busy, setBusy] = useState(false);
  const make = async () => {
    try { return await toPng(ref.current, { pixelRatio: 2, cacheBust: true }); }
    catch { return toPng(ref.current, { pixelRatio: 2, skipFonts: true }); }
  };
  const download = async () => {
    setBusy(true);
    try {
      const url = await make();
      const a = document.createElement("a");
      a.href = url; a.download = `dhanara-${id}-projection.png`; a.click();
      return true;
    } catch { toast.error("Could not generate the card. Please try again."); return false; }
    finally { setBusy(false); }
  };
  const shareWa = async (text) => {
    setBusy(true);
    try {
      const blob = await (await fetch(await make())).blob();
      const file = new File([blob], `dhanara-${id}-projection.png`, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], text }); return; }
    } catch { /* fall back to text share */ }
    finally { setBusy(false); }
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };
  return { busy, download, shareWa };
};

export const CalcPanel = ({ calc, values, setValue }) => {
  const { t } = usePrefs();
  const ref = useRef(null);
  const out = calc.run(values);
  const results = out.results.map(([k, v]) => [t(k), v]);
  const inputs = calc.fields.map((f) => [t(f.label), fmtVal(values[f.key], f.unit, t)]);
  const main = results[results.length - 1];
  const { busy, download, shareWa } = useShare(ref, calc.id);
  const waText = `My illustrative ${t(calc.name)} projection on Dhanara:\n${inputs.map(([l, v]) => `${l}: ${v}`).join("\n")}\n${results.map(([l, v]) => `${l}: ${v}`).join("\n")}\n\nIllustrative projection only — not a guarantee. Mutual fund investments are subject to market risks.\n${window.location.origin}`;
  const years = values.years;

  return (
    <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-5" data-testid={`calc-panel-${calc.id}`}>
      <div className="card rounded-[24px] p-5 sm:p-7 space-y-7 overflow-hidden">
        <div className="text-xs font-bold uppercase tracking-[0.16em] text-mute">{t("inputs")}</div>
        {calc.fields.map((f) => (
          <NumberField key={f.key} testid={`${calc.id}-${f.key}`} label={t(f.label)} value={values[f.key]} onChange={(v) => setValue(f.key, v)} min={f.min} max={f.max} step={f.step} unit={f.unit} />
        ))}
      </div>
      <div className="card rounded-[24px] p-5 sm:p-7 overflow-hidden flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-mute">{t("results")}</span>
          <span className="rounded-full bg-soft px-2.5 py-1 text-[12px] font-semibold text-accent">{t("illus")}</span>
        </div>
        <div className="mt-5">
          <div className="text-sm font-semibold text-mute">{main[0]}</div>
          <div data-testid={`${calc.id}-main-result`} className="mt-1 font-num font-semibold text-4xl sm:text-5xl tracking-tight text-accent break-all">{main[1]}</div>
        </div>
        <dl className="mt-5 grid sm:grid-cols-3 gap-3">
          {results.slice(0, -1).slice(-3).map(([l, v], k) => (
            <div key={l} className="rounded-2xl border border-line bg-surface2 px-4 py-3 min-w-0">
              <dt className="text-xs font-semibold text-mute">{l}</dt>
              <dd data-testid={`${calc.id}-result-${k}`} className="mt-1 font-num font-semibold text-ink truncate">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6">
          <AreaChart testid={`${calc.id}-chart`} series={out.series} la={t(out.sa)} lb={t(out.sb)} startLabel={`0 ${t("yrs")}`} endLabel={`${years} ${t("years")}`} />
        </div>
        {out.note && <p className="mt-4 flex gap-2 text-xs leading-relaxed text-mute"><Info size={14} className="shrink-0 mt-0.5 text-accent" />{t(out.note)}</p>}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button disabled={busy} onClick={async () => { if (await download()) toast.success(t("downloaded")); }} data-testid={`${calc.id}-share-download-btn`}
            className="flex-1 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink text-canvas px-5 text-sm font-bold hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] duration-200 disabled:opacity-60">
            <Download size={16} /> {busy ? t("preparing") : t("share")}
          </button>
          <button disabled={busy} onClick={() => shareWa(waText)} data-testid={`${calc.id}-share-whatsapp-btn`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line px-5 text-sm font-bold text-ink hover:border-accent hover:text-accent transition-colors duration-200 disabled:opacity-60">
            <MessageCircle size={16} /> {t("share_wa")}
          </button>
        </div>
      </div>
      <ShareCard ref={ref} title={t(calc.name)} inputs={inputs} results={results} />
    </div>
  );
};
