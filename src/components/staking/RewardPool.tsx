"use client";

import { useEffect, useState } from "react";
import { CHART_URL, GEN_CA, JUP_URL, ALCH_CA, ALCH_CHART_URL, ALCH_POOL_TOKEN_ACCOUNT, ALCH_POOL_VERIFIED, ALCH_POOL_WALLET, ALCH_SOLSCAN_URL, POOL_SOLSCAN_URL } from "@/lib/docs";

// publicnode answers browser (CORS) requests for getAccountInfo; the public
// mainnet-beta endpoint returns 403 to browser origins, so it is only a fallback.
const RPCS = ["https://solana-rpc.publicnode.com", "https://api.mainnet-beta.solana.com"];

/**
 * Reads the pool's $ALCH token account straight from Solana and only trusts
 * it if the account is owned by the pool wallet and holds the $ALCH mint.
 */
async function readPool(): Promise<number | null> {
  for (const url of RPCS) {
    try {
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "getAccountInfo", params: [ALCH_POOL_TOKEN_ACCOUNT, { encoding: "jsonParsed" }] }),
      });
      if (!r.ok) continue;
      const d = await r.json();
      const info = d?.result?.value?.data?.parsed?.info;
      if (!info || info.owner !== ALCH_POOL_WALLET || info.mint !== ALCH_CA) continue;
      const n = Number(info.tokenAmount?.uiAmountString);
      if (Number.isFinite(n)) return n;
    } catch {
      /* next RPC */
    }
  }
  return null;
}

function Copy({ value, label }: { value: string; label: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => { try { await navigator.clipboard.writeText(value); setOk(true); window.setTimeout(() => setOk(false), 1400); } catch { /* blocked */ } }}
      className="shrink-0 rounded-lg border border-[#2a3166] bg-[#0e1230] px-3 py-1.5 text-xs font-semibold text-[#ecebf7] hover:border-[#7389ff]"
      aria-label={label}
    >
      {ok ? "Copied" : "Copy"}
    </button>
  );
}

function Addr({ k, v, links }: { k: string; v: string; links: [string, string][] }) {
  return (
    <div className="rounded-xl border border-[#1c2147] bg-[#060925] p-3.5 text-left">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] uppercase tracking-wider text-[#6d71a0]">{k}</span>
        <span className="flex gap-3 text-xs">
          {links.map(([t, h]) => (
            <a key={h} href={h} target="_blank" rel="noopener noreferrer" className="text-[#a3b2ff] hover:text-white">{t} ↗</a>
          ))}
        </span>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <code className="min-w-0 flex-1 break-all font-mono text-[12.5px] leading-snug text-[#fff4cf]">{v}</code>
        <Copy value={v} label={`Copy ${k}`} />
      </div>
    </div>
  );
}

export default function RewardPool() {
  const [live, setLive] = useState<number | null>(null);
  const [state, setState] = useState<"loading" | "live" | "fallback">("loading");
  useEffect(() => {
    let on = true;
    readPool().then((n) => { if (!on) return; if (n === null) setState("fallback"); else { setLive(n); setState("live"); } });
    return () => { on = false; };
  }, []);
  const shown = state === "live" && live !== null ? live : ALCH_POOL_VERIFIED;

  return (
    <section className="mb-10 text-left" aria-labelledby="pool-title">
      <div className="mb-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <span className="rounded-full border border-[#2a3166] bg-[#090c24] px-4 py-2 text-sm font-semibold text-[#a3b2ff]">Stake $GENERATE</span>
        <span className="font-[family-name:var(--font-pixel)] text-xs tracking-[0.12em] text-ember-500" aria-hidden="true">EARN →</span>
        <span className="rounded-full border border-[#2a3166] bg-[#090c24] px-4 py-2 text-sm font-semibold text-[#fff4cf]">$ALCH rewards</span>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-[#2a3166] bg-[radial-gradient(ellipse_at_50%_0%,#1d2456,#090c24_65%)] p-5 sm:p-6">
        <div className="font-[family-name:var(--font-pixel)] text-[11px] tracking-[0.12em] text-ember-500">REWARD POOL</div>
        <h2 id="pool-title" className="mt-2 text-lg font-bold text-white">$ALCH set aside to fund staking</h2>
        <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-mono text-3xl font-bold text-[#fff4cf] sm:text-4xl">{Math.floor(shown).toLocaleString()}</span>
          <span className="text-lg font-semibold text-[#a3b2ff]">$ALCH</span>
        </div>
        <div className="mt-1 flex items-center gap-2 text-xs text-[#a9acd0]">
          <span className={`inline-block h-2 w-2 rounded-full ${state === "live" ? "bg-[#4ade80] shadow-[0_0_8px_#4ade80]" : "bg-[#6d71a0]"}`} />
          {state === "loading" && "Reading the pool wallet on Solana…"}
          {state === "live" && "Live balance of the pool wallet, read from Solana just now"}
          {state === "fallback" && "Verified on-chain 22 Dec 2026 (live read unavailable)"}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[#a9acd0]">
          Stake <b className="text-white">$GENERATE</b> and earn <b className="text-white">$ALCH</b>. Rewards are paid from this pool, about 24% of the $ALCH supply,
          held in a public wallet that anyone can check on-chain at any time.
        </p>
        <div className="mt-5 grid gap-3">
          {GEN_CA && <Addr k="$GENERATE contract (you stake)" v={GEN_CA} links={[["Buy", JUP_URL], ["Chart", CHART_URL]]} />}
          <Addr k="Reward pool wallet" v={ALCH_POOL_WALLET} links={[["Solscan", POOL_SOLSCAN_URL]]} />
          <Addr k="$ALCH contract" v={ALCH_CA} links={[["Chart", ALCH_CHART_URL], ["Solscan", ALCH_SOLSCAN_URL]]} />
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[#6d71a0]">
          Reward rates and staking terms will be published before staking opens. Only trust contract addresses posted on this site.
          Nothing here is financial advice.
        </p>
      </div>
    </section>
  );
}
