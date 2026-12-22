import type { Metadata } from "next";
import Link from "next/link";
import DocsShell from "@/components/docs/DocsShell";
import { AzarusBanner, PipelineFigure } from "@/components/docs/Banner";
import { Azarus, H2 } from "@/components/docs/Bits";
import CaStrip from "@/components/CaStrip";
import { PAGES } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Introduction · Generative Intelligence Docs",
  description: "Generative Intelligence turns plain-language ideas into working apps and games. Start here.",
};

const page = PAGES[0];

export default function Introduction() {
  return (
    <DocsShell title="Introduction" icon={page.icon} toc={page.toc} lede="Welcome to Generative Intelligence." banner={<AzarusBanner />}>
      <CaStrip />
      <p style={{ marginTop: 22 }}>
        Every app starts as a sentence. <strong>Generative Intelligence</strong> takes that sentence, whether it&apos;s a game idea, a tool you
        wish existed or a weekend experiment, and turns it into working software. You describe it. GEN builds it. You don&apos;t write a line of code.
      </p>
      <Azarus>
        <b>Azarus</b> is the keeper of the lattice, the quiet watcher who appears throughout these docs. Look for this face when there is
        something worth remembering.
      </Azarus>

      <H2 id="what-it-is">What Generative Intelligence is</H2>
      <p>
        GEN is a prompt-to-app studio. You write what you want in plain words, choose a <strong>pipeline</strong> (the engine that plans, writes
        and checks the code) and GEN produces an app you can preview and refine. Ideas that took a team a week become something you can try in minutes.
      </p>
      <div className="docs-cards">
        <div className="docs-card"><div className="k">DESCRIBE</div><h4>Plain language in</h4><p>No frameworks, no setup. A clear paragraph is the whole spec.</p></div>
        <div className="docs-card"><div className="k">GENERATE</div><h4>Working code out</h4><p>Pipelines plan the structure, write it and test it before you see it.</p></div>
        <div className="docs-card"><div className="k">ITERATE</div><h4>Refine by talking</h4><p>Ask for changes the way you&apos;d ask a teammate, and the build updates.</p></div>
      </div>

      <H2 id="how-it-works">How a build happens</H2>
      <figure className="docs-fig">
        <div className="frame"><PipelineFigure /></div>
        <figcaption>Prompt, pipeline, result.</figcaption>
      </figure>
      <ol>
        <li><strong>You describe the idea.</strong> What it is, who uses it, what it should do first.</li>
        <li><strong>A pipeline takes over.</strong> It breaks the idea into parts, writes them and checks that they run together.</li>
        <li><strong>You get a preview.</strong> Try it, then ask for changes until it feels right.</li>
      </ol>

      <H2 id="who-its-for">Who it is for</H2>
      <ul>
        <li><strong>Creators</strong> who have ideas but no time to learn a stack.</li>
        <li><strong>Builders</strong> who want a working prototype before they commit.</li>
        <li><strong>Communities</strong> that want small games and tools of their own.</li>
      </ul>
      <p>
        New here? Go to <Link className="link" href="/docs/get-started/">Get Started</Link>, or jump straight into the <Link className="link" href="/create/">generator</Link>.
      </p>
    </DocsShell>
  );
}
