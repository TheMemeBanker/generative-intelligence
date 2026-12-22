import type { Metadata } from "next";
import Link from "next/link";
import DocsShell from "@/components/docs/DocsShell";
import { Azarus, CopyCA, H2 } from "@/components/docs/Bits";
import StakeBox from "@/components/docs/StakeBox";
import { ALCH_CA, ALCH_CHART_URL, ALCH_POOL_WALLET, CHART_URL, GEN_CA, JUP_URL, PAGES, POOL_SOLSCAN_URL, PUMP_URL, SOLSCAN_URL } from "@/lib/docs";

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

      <H2 id="stake">Staking: earn $ALCH</H2>
      <p>
        Stake <strong>$GENERATE</strong> and earn <strong>$ALCH</strong>, the Alchemist AI token. <strong>241M $ALCH</strong> (about 24% of its supply) has been set
        aside in a public wallet to fund staking rewards. Anyone can check that balance on-chain at any time.
      </p>
      <StakeBox />
      <div className="docs-tablewrap">
        <table className="docs-table">
          <tbody>
            <tr><td>You stake</td><td>$GENERATE</td></tr>
            <tr><td>You earn</td><td>$ALCH</td></tr>
            <tr><td>Reward pool</td><td>241,016,051 $ALCH (verified on-chain 22 Dec 2026)</td></tr>
            <tr><td>Pool wallet</td><td><a className="link" href={POOL_SOLSCAN_URL} target="_blank" rel="noopener noreferrer"><code>{ALCH_POOL_WALLET}</code></a></td></tr>
            <tr><td>$ALCH contract</td><td><a className="link" href={ALCH_CHART_URL} target="_blank" rel="noopener noreferrer"><code>{ALCH_CA}</code></a></td></tr>
          </tbody>
        </table>
      </div>
      <p>
        See the live pool balance on the <Link className="link" href="/stake/">staking page</Link>. Reward rates and terms will be published before staking opens.
        Nothing on this site is a promise of returns, and nothing here is financial advice.
      </p>
    </DocsShell>
  );
}
