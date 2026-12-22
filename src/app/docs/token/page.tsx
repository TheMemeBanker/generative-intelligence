import type { Metadata } from "next";
import Link from "next/link";
import DocsShell from "@/components/docs/DocsShell";
import { Azarus, CopyCA, H2 } from "@/components/docs/Bits";
import { CHART_URL, GEN_CA, JUP_URL, PAGES, PUMP_URL, SOLSCAN_URL } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Token $GENERATE · Generative Intelligence Docs",
  description: "The official $GENERATE contract address and where to buy.",
};

const page = PAGES[4];

export default function Token() {
  return (
    <DocsShell title="Token $GENERATE" icon={page.icon} toc={page.toc} lede="The community token of Generative Intelligence, on Solana.">
      <H2 id="contract">Contract address</H2>
      {GEN_CA ? (
        <>
          <p>This is the only official $GENERATE contract. Always check the full address before you buy.</p>
          <CopyCA ca={GEN_CA} />
        </>
      ) : (
        <div className="docs-ca docs-ca-soon">
          <span className="docs-soon-dot" aria-hidden="true" />
          <div>
            <b>Contract address coming soon.</b>
            <span>The official $GENERATE address will be posted here, and only here.</span>
          </div>
        </div>
      )}
      <Azarus><b>Watch for fakes.</b> Until the address appears on this page, any token calling itself $GENERATE is not ours. Once it is posted, check it character for character before you buy.</Azarus>

      <H2 id="facts">On-chain facts</H2>
      {GEN_CA ? (
        <p>Verify supply, authorities and holders yourself on <a className="link" href={SOLSCAN_URL} target="_blank" rel="noopener noreferrer">Solscan</a>.</p>
      ) : (
        <p>Supply, decimals and authority details will be listed here, checked on-chain, as soon as the contract is live.</p>
      )}

      <H2 id="buy">Where to buy</H2>
      {GEN_CA ? (
        <div className="docs-btns">
          <a className="docs-btn primary" href={JUP_URL} target="_blank" rel="noopener noreferrer">Buy on Jupiter ↗</a>
          <a className="docs-btn" href={PUMP_URL} target="_blank" rel="noopener noreferrer">pump.fun ↗</a>
          <a className="docs-btn" href={CHART_URL} target="_blank" rel="noopener noreferrer">Chart ↗</a>
        </div>
      ) : (
        <p>Buy links go live with the contract address. Nothing to buy yet.</p>
      )}

      <H2 id="stake">Staking</H2>
      <p>
        $GENERATE staking is being prepared. Follow progress on the <Link className="link" href="/stake/">staking page</Link>. Nothing on this site is a promise of
        returns, and nothing here is financial advice.
      </p>
    </DocsShell>
  );
}
