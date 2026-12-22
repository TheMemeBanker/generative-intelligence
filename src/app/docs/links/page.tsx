import type { Metadata } from "next";
import Link from "next/link";
import DocsShell from "@/components/docs/DocsShell";
import { H2 } from "@/components/docs/Bits";
import { CHART_URL, GEN_CA, JUP_URL, PAGES, PUMP_URL, SOLSCAN_URL } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Related Links · Generative Intelligence Docs",
  description: "Official Generative Intelligence and $GENERATE links.",
};

const page = PAGES[5];

const out = (href: string, k: string, t: string, d: string) => (
  <a className="docs-card" href={href} target="_blank" rel="noopener noreferrer"><div className="k">{k}</div><h4>{t} ↗</h4><p>{d}</p></a>
);

export default function Links() {
  return (
    <DocsShell title="Related Links" icon={page.icon} toc={page.toc} lede="Official places to find Generative Intelligence.">
      <H2 id="app">App</H2>
      <div className="docs-cards">
        <Link className="docs-card" href="/create/"><div className="k">BUILD</div><h4>Generator</h4><p>Describe an idea and generate it.</p></Link>
        <Link className="docs-card" href="/stake/"><div className="k">STAKE</div><h4>Staking</h4><p>$GENERATE staking status.</p></Link>
        <Link className="docs-card" href="/"><div className="k">LEARN</div><h4>Docs</h4><p>You are here.</p></Link>
      </div>

      <H2 id="market">Market</H2>
      {GEN_CA ? (
        <div className="docs-cards">
          {out(JUP_URL, "SWAP", "Jupiter", "Buy or sell $GENERATE.")}
          {out(PUMP_URL, "LAUNCH", "pump.fun", "The $GENERATE launch page.")}
          {out(CHART_URL, "CHART", "DexScreener", "Live price and pairs.")}
          {out(SOLSCAN_URL, "EXPLORER", "Solscan", "Holders, supply and transfers.")}
        </div>
      ) : (
        <p>Market links go live with the $GENERATE contract address. See <Link className="link" href="/docs/token/">Token $GENERATE</Link>.</p>
      )}

      <H2 id="brand">Brand assets</H2>
      <p>The pixel <strong>G</strong> is the official Generative Intelligence logo. Please use these files as they are: no recolouring, stretching or added effects.</p>
      <div className="docs-brandbox">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/G-logo-1440.png" alt="The Generative Intelligence G logo" width={1440} height={1440} />
        <div>
          <div className="docs-btns" style={{ marginBottom: 12 }}>
            <a className="docs-btn primary" href="/brand/G-logo-1440.png" download>PNG, 1440 px</a>
            <a className="docs-btn" href="/brand/g-logo.svg" download>SVG tile</a>
            <a className="docs-btn" href="/brand/g-mark.svg" download>SVG mark only</a>
            <a className="docs-btn" href="/brand/G-logo-transparent.png" download>PNG, transparent</a>
          </div>
          <div className="docs-swatches">
            {[["Azure", "#344CEC"], ["Ice", "#A3B2FF"], ["Glint", "#FFF4CF"], ["Night", "#03051A"], ["Ember", "#FF8A3D"]].map(([n, c]) => (
              <div key={c}><i style={{ background: c }} /><b>{n}</b><code>{c}</code></div>
            ))}
          </div>
        </div>
      </div>
    </DocsShell>
  );
}
