// Single source for the docs sidebar, search index and prev/next links.
// $GENERATE contract address. Empty = "CA coming soon" everywhere on the site.
export const GEN_CA = "";
export const PUMP_URL = GEN_CA ? `https://pump.fun/coin/${GEN_CA}` : "";
export const JUP_URL = GEN_CA ? `https://jup.ag/swap/SOL-${GEN_CA}` : "";
export const CHART_URL = GEN_CA ? `https://dexscreener.com/solana/${GEN_CA}` : "";
export const SOLSCAN_URL = GEN_CA ? `https://solscan.io/token/${GEN_CA}` : "";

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
      { id: "stake", label: "Staking" },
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
