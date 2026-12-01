import { forwardRef } from "react";
import { LogoMark, Wordmark, WordmarkFilters } from "./Logo";

const J = '"Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
const I = 'Inter, "Noto Sans Devanagari", sans-serif';

export const ShareCard = forwardRef(({ title, inputs, results }, ref) => {
  const main = results[results.length - 1];
  const rest = results.slice(0, -1);
  return (
    <div style={{ position: "fixed", left: -10000, top: 0, pointerEvents: "none" }} aria-hidden>
      <div ref={ref} data-testid="share-card" style={{ width: 540, height: 675, background: "#090D16", color: "#F8FAFC", fontFamily: J, padding: 36, boxSizing: "border-box", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <WordmarkFilters />
        <div style={{ position: "absolute", right: -120, top: -120, width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,0.28), transparent 65%)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 10, position: "relative" }}>
          <LogoMark size={40} />
          <Wordmark w={150} dark />
        </div>
        <div style={{ marginTop: 8, fontSize: 11.5, fontWeight: 600, color: "#94A3B8", letterSpacing: "0.04em" }}>DHANARA WEALTH • AMFI-Registered MFD (ARN-375223)</div>
        <div style={{ marginTop: 26, fontSize: 12, fontWeight: 700, color: "#10B981", letterSpacing: "0.16em", textTransform: "uppercase" }}>Illustrative Projection</div>
        <div style={{ marginTop: 6, fontSize: 30, fontWeight: 800, letterSpacing: "-0.025em" }}>{title}</div>
        <div style={{ marginTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {inputs.map(([l, v]) => (
            <div key={l} style={{ border: "1px solid #1E293B", borderRadius: 14, padding: "10px 14px", background: "#111827" }}>
              <div style={{ fontSize: 11, color: "#94A3B8", fontWeight: 600 }}>{l}</div>
              <div style={{ fontFamily: I, fontSize: 17, fontWeight: 600, marginTop: 3 }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16 }}>
          {rest.map(([l, v]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid #1E293B", fontSize: 14 }}>
              <span style={{ color: "#94A3B8", fontWeight: 600 }}>{l}</span>
              <span style={{ fontFamily: I, fontWeight: 600 }}>{v}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "auto", borderRadius: 18, padding: "16px 18px", background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.35)" }}>
          <div style={{ fontSize: 12, color: "#A7F3D0", fontWeight: 700 }}>{main?.[0]}</div>
          <div style={{ fontFamily: I, fontSize: 38, fontWeight: 600, color: "#10B981", marginTop: 2 }}>{main?.[1]}</div>
        </div>
        <div style={{ marginTop: 14, fontSize: 10.5, lineHeight: 1.5, color: "#94A3B8" }}>
          Illustrative projection only — not a guarantee. Mutual fund investments are subject to market risks.
          <br />EUIN: E720098 • Read all scheme related documents carefully.
        </div>
      </div>
    </div>
  );
});
ShareCard.displayName = "ShareCard";
