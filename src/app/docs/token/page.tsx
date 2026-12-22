import type { Metadata } from "next";
import Link from "next/link";
import DocsShell from "@/components/docs/DocsShell";
import { Azarus, CopyCA, H2 } from "@/components/docs/Bits";
import { CHART_URL, GEN_CA, JUP_URL, PAGES, PUMP_URL, SOLSCAN_URL } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Token $GEN · Generative Intelligence Docs",
  description: "The $GEN contract address, verified on-chain facts and where to buy.",
};

const page = PAGES[4];

export default function Token() {
  return (
    <DocsShell title="Token $GEN" icon={page.icon} toc={page.toc} lede="The community token of Generative Intelligence, on Solana.">
      <H2 id="contract">Contract address</H2>
      <p>This is the only official $GEN contract. Always check the full address before you buy.</p>
      <CopyCA ca={GEN_CA} />
      <Azarus><b>Watch for fakes.</b> Copycat tokens reuse the name and ticker. If the address doesn&apos;t match the one above character for character, it isn&apos;t $GEN.</Azarus>

      <H2 id="facts">On-chain facts</H2>
      <div className="docs-tablewrap">
        <table className="docs-table">
          <tbody>
            <tr><td>Name / ticker</td><td>Generative Intelligence / GEN</td></tr>
            <tr><td>Chain</td><td>Solana (Token-2022 program)</td></tr>
            <tr><td>Decimals</td><td>6</td></tr>
            <tr><td>Supply</td><td>About 999.4M (launched at 1B)</td></tr>
            <tr><td>Mint authority</td><td>Revoked: no new $GEN can ever be minted</td></tr>
            <tr><td>Freeze authority</td><td>Revoked: no wallet can be frozen</td></tr>
          </tbody>
        </table>
      </div>
      <p>Verify any of this yourself on <a className="link" href={SOLSCAN_URL} target="_blank" rel="noopener noreferrer">Solscan</a>.</p>

      <H2 id="buy">Where to buy</H2>
      <div className="docs-btns">
        <a className="docs-btn primary" href={JUP_URL} target="_blank" rel="noopener noreferrer">Buy on Jupiter ↗</a>
        <a className="docs-btn" href={PUMP_URL} target="_blank" rel="noopener noreferrer">pump.fun ↗</a>
        <a className="docs-btn" href={CHART_URL} target="_blank" rel="noopener noreferrer">Chart ↗</a>
      </div>

      <H2 id="stake">Staking</H2>
      <p>
        $GEN staking is being prepared. Follow progress on the <Link className="link" href="/stake/">staking page</Link>. Nothing on this site is a promise of
        returns, and nothing here is financial advice.
      </p>
    </DocsShell>
  );
}
