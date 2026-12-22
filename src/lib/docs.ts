// Single source for the docs sidebar, search index and prev/next links.
// $GENERATE contract address. Single source for the whole site.
// Verified on-chain 2026-12-22: Token-2022, "Generative Intelligence" / GENERATE,
// 6 decimals, 1,000,000,000 supply, mint + freeze authority revoked.
export const GEN_CA = "EiemwEZu21VoGoNbLqHSdWgm4mdedYcSgtsHDxCFpump";
export const GEN_FACTS = {
  name: "Generative Intelligence",
  ticker: "GENERATE",
  program: "Token-2022",
  decimals: 6,
  supply: "1,000,000,000",
  verified: "22 Dec 2026",
};
export const PUMP_URL = GEN_CA ? `https://pump.fun/coin/${GEN_CA}` : "";
export const JUP_URL = GEN_CA ? `https://jup.ag/swap/SOL-${GEN_CA}` : "";
export const CHART_URL = GEN_CA ? `https://dexscreener.com/solana/${GEN_CA}` : "";
export const SOLSCAN_URL = GEN_CA ? `https://solscan.io/token/${GEN_CA}` : "";

// $ALCH (Alchemist AI) is the staking reward token. Verified on-chain 2026-12-22:
// SPL Token, 6 decimals, ~999.95M supply, mint + freeze authority revoked.
export const ALCH_CA = "HNg5PYJmtqcmzXrv6S9zP1CDKk5BgDuyFBxbvNApump";
// Wallet holding the $ALCH set aside to fund $GENERATE staking rewards.
// Verified 2026-12-22: 241,016,051.93 $ALCH in token account EhAjzQQ9…vMmP.
export const ALCH_POOL_WALLET = "CLNEVwuSAiGsvPtE74yLhda4beNfd8qfZXVKkUcAJZDL";
export const ALCH_POOL_TOKEN_ACCOUNT = "EhAjzQQ923JfWcmQJvX5PiXjeBufeF4m9fkCVhsDvMmP"; // the pool wallet's $ALCH token account
export const ALCH_POOL_VERIFIED = 241016051.93;
export const ALCH_CHART_URL = `https://dexscreener.com/solana/${ALCH_CA}`;
export const ALCH_SOLSCAN_URL = `https://solscan.io/token/${ALCH_CA}`;
export const POOL_SOLSCAN_URL = `https://solscan.io/account/${ALCH_POOL_WALLET}`;

// Streamflow stake pool for $GENERATE (stake $GENERATE, rewards in $ALCH).
// Empty until a pool for the $GENERATE mint exists. The old pool 3utHz…B56Z was
// created for the removed CA and must not be used. Staking transactions are only
// possible when BOTH GEN_CA and STAKE_POOL_ID are set (and verified on-chain).
export const STAKE_POOL_ID = "";
export const STAKING_LIVE = Boolean(GEN_CA && STAKE_POOL_ID);

export type Icon = "wand" | "rocket" | "flask" | "bolt" | "coins" | "link";
export type TocItem = { id: string; label: string };
export type DocPage = { href: string; title: string; nav?: string; icon: Icon; external?: boolean; toc: TocItem[] };

export const PAGES: DocPage[] = [
  {
    href: "/",
    title: "Introduction",
    icon: "wand",
    toc: [
      { id: "what-it-is", label: "What Generative Intelligence is" },
      { id: "how-it-works", label: "How a build happens" },
      { id: "who-its-for", label: "Who it is for" },
    ],
  },
  {
    href: "/docs/get-started/",
    title: "Get Started",
    icon: "rocket",
    toc: [
      { id: "connect", label: "1. Connect a wallet" },
      { id: "describe", label: "2. Describe your idea" },
      { id: "pipeline", label: "3. Pick a pipeline" },
      { id: "generate", label: "4. Generate and refine" },
    ],
  },
  {
    href: "/docs/generative-101/",
    title: "Generative 101",
    icon: "flask",
    toc: [
      { id: "anatomy", label: "Anatomy of a good prompt" },
      { id: "examples", label: "Vague vs specific" },
      { id: "pipelines", label: "The four pipelines" },
      { id: "iterate", label: "Iterating" },
    ],
  },
  { href: "/create/", title: "Generate Now!", icon: "bolt", external: true, toc: [] },
  {
    href: "/docs/token/",
    title: "Token $GENERATE",
    nav: "$GENERATE",
    icon: "coins",
    toc: [
      { id: "contract", label: "Contract address" },
      { id: "facts", label: "On-chain facts" },
      { id: "buy", label: "Where to buy" },
      { id: "stake", label: "Staking: earn $ALCH" },
    ],
  },
  {
    href: "/docs/links/",
    title: "Related Links",
    icon: "link",
    toc: [
      { id: "app", label: "App" },
      { id: "market", label: "Market" },
      { id: "brand", label: "Brand assets" },
    ],
  },
];

export const DOC_PAGES = PAGES.filter((p) => !p.external);
