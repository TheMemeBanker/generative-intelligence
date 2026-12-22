import type { Metadata } from "next";
import Link from "next/link";
import DocsShell from "@/components/docs/DocsShell";
import { Azuris, H2 } from "@/components/docs/Bits";
import { PAGES } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Get Started · Generative Intelligence Docs",
  description: "Connect a wallet, describe your idea, pick a pipeline and generate your first app.",
};

const page = PAGES[1];

export default function GetStarted() {
  return (
    <DocsShell title="Get Started" icon={page.icon} toc={page.toc} lede="From idea to first build in four steps.">
      <p>You need a Solana wallet and an idea. Everything else happens in the <Link className="link" href="/create/">generator</Link>.</p>

      <H2 id="connect">1. Connect a wallet</H2>
      <p>
        Press <strong>Connect Wallet</strong> in the top bar and choose <strong>Phantom</strong> or <strong>Solflare</strong>. Connecting only shares your
        public address; GEN never asks for your seed phrase or private key.
      </p>
      <Azuris><b>Never share your seed phrase.</b> No one from Generative Intelligence will ever ask for it, in a DM, a form or anywhere else.</Azuris>

      <H2 id="describe">2. Describe your idea</H2>
      <p>Write what you want the way you&apos;d explain it to a friend. Good descriptions answer three things:</p>
      <ul>
        <li><strong>What</strong> it is: &ldquo;a snake game&rdquo;, &ldquo;a habit tracker&rdquo;.</li>
        <li><strong>How it behaves</strong>: &ldquo;the snake speeds up every 5 apples&rdquo;.</li>
        <li><strong>How it looks</strong>: &ldquo;dark theme, pixel font, big score in the corner&rdquo;.</li>
      </ul>
      <p>Stuck? The generator has idea starters; tap one to fill the prompt and edit from there.</p>

      <H2 id="pipeline">3. Pick a pipeline</H2>
      <p>
        Pipelines trade speed for depth. <strong>Normal</strong> is the recommended default. Use <strong>Fast</strong> for quick sketches and the deeper
        pipelines for bigger or code-heavy builds. The full comparison is in <Link className="link" href="/docs/generative-101/#pipelines">Generative 101</Link>.
      </p>

      <H2 id="generate">4. Generate and refine</H2>
      <p>
        Press <strong>Generate</strong>. When the build is ready, preview it and ask for changes in plain words: &ldquo;make the buttons bigger&rdquo;,
        &ldquo;add a high-score table&rdquo;. Each request builds on the last version.
      </p>
      <p>Generation access is opening in stages. If it isn&apos;t open for your wallet yet, keep an eye on the announcements.</p>
    </DocsShell>
  );
}
