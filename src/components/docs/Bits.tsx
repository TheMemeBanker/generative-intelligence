"use client";

import { useState } from "react";

export function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id}>
      {children}
      <a className="anchor" href={`#${id}`} aria-label="Link to this section">#</a>
    </h2>
  );
}

export function CopyCA({ ca }: { ca: string }) {
  const [ok, setOk] = useState(false);
  return (
    <div className="docs-ca">
      <code>{ca}</code>
      <button
        type="button"
        className="docs-btn"
        onClick={async () => {
          try { await navigator.clipboard.writeText(ca); setOk(true); window.setTimeout(() => setOk(false), 1500); } catch { /* clipboard blocked */ }
        }}
      >
        {ok ? "Copied" : "Copy CA"}
      </button>
    </div>
  );
}

export function Azuris({ children }: { children: React.ReactNode }) {
  return (
    <div className="docs-callout">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/azuris.png" alt="Azuris" />
      <div>{children}</div>
    </div>
  );
}
