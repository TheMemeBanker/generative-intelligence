"use client";

import { useState } from "react";
import { CHART_URL, GEN_CA, JUP_URL } from "@/lib/docs";

/** The $GENERATE contract address with copy + buy, shown wherever people land. */
export default function CaStrip({ className = "" }: { className?: string }) {
  const [ok, setOk] = useState(false);
  if (!GEN_CA) return null;
  return (
    <div className={`ca-strip ${className}`}>
      <span className="ca-k">$GENERATE CA</span>
      <code className="ca-v">{GEN_CA}</code>
      <span className="ca-acts">
        <button
          type="button"
          onClick={async () => { try { await navigator.clipboard.writeText(GEN_CA); setOk(true); window.setTimeout(() => setOk(false), 1400); } catch { /* blocked */ } }}
          aria-label="Copy the $GENERATE contract address"
        >
          {ok ? "Copied" : "Copy"}
        </button>
        <a href={JUP_URL} target="_blank" rel="noopener noreferrer" className="buy">Buy ↗</a>
        <a href={CHART_URL} target="_blank" rel="noopener noreferrer">Chart ↗</a>
      </span>
    </div>
  );
}
