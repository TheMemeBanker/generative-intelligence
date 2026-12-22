import type { Metadata } from "next";
import Link from "next/link";
import DocsShell from "@/components/docs/DocsShell";
import { H2 } from "@/components/docs/Bits";
import { CHART_URL, JUP_URL, PAGES, PUMP_URL, SOLSCAN_URL } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Related Links · Generative Intelligence Docs",
  description: "Official Generative Intelligence and $GEN links.",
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
        <Link className="docs-card" href="/stake/"><div className="k">STAKE</div><h4>Staking</h4><p>$GEN staking status.</p></Link>
        <Link className="docs-card" href="/"><div className="k">LEARN</div><h4>Docs</h4><p>You are here.</p></Link>
      </div>

      <H2 id="market">Market</H2>
      <div className="docs-cards">
        {out(JUP_URL, "SWAP", "Jupiter", "Buy or sell $GEN.")}
        {out(PUMP_URL, "LAUNCH", "pump.fun", "The $GEN launch page.")}
        {out(CHART_URL, "CHART", "DexScreener", "Live price and pairs.")}
        {out(SOLSCAN_URL, "EXPLORER", "Solscan", "Holders, supply and transfers.")}
      </div>
    </DocsShell>
  );
}
