import type { Metadata } from "next";
import DocsShell from "@/components/docs/DocsShell";
import { Azuris, H2 } from "@/components/docs/Bits";
import { PAGES } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Generative 101 · Generative Intelligence Docs",
  description: "How to write prompts that build well, and which GEN pipeline to choose.",
};

const page = PAGES[2];

const PIPES = [
  ["Normal", "3–5 min", "Balanced speed and quality. The recommended default for most apps."],
  ["Fast", "1–2 min", "Rapid prototypes and quick sketches. Lighter checks."],
  ["Kimi 2.5 Thinking", "6–10 min", "Reads context deeply. Best when the idea has many moving parts."],
  ["GEN V4", "5–8 min", "Tuned for code-heavy builds: logic, data and tools."],
];

export default function Generative101() {
  return (
    <DocsShell title="Generative 101" icon={page.icon} toc={page.toc} lede="The craft of describing software so it builds the first time.">
      <p>The generator is only as good as the description it gets. A few habits make a big difference.</p>

      <H2 id="anatomy">Anatomy of a good prompt</H2>
      <ol>
        <li><strong>One-line purpose.</strong> &ldquo;A two-player trivia game for my Discord.&rdquo;</li>
        <li><strong>The core loop.</strong> What the user does over and over, and what happens each time.</li>
        <li><strong>Rules and edge cases.</strong> Limits, scoring, what happens when something runs out.</li>
        <li><strong>The look.</strong> Theme, colors, layout, mobile or desktop.</li>
      </ol>

      <H2 id="examples">Vague vs specific</H2>
      <div className="docs-tablewrap">
        <table className="docs-table">
          <thead><tr><th>Vague</th><th>Specific</th></tr></thead>
          <tbody>
            <tr><td>Make a weather app</td><td>A weather app that shows today and the next 3 days for my location, and suggests what to wear based on temperature and rain.</td></tr>
            <tr><td>Snake game</td><td>A snake game on a 20×20 grid. The snake speeds up every 5 apples; show the score and a best score saved in the browser.</td></tr>
            <tr><td>Drawing tool</td><td>A drawing canvas with 8 colors, 3 brush sizes, undo, clear and a button to save the picture as PNG.</td></tr>
          </tbody>
        </table>
      </div>
      <Azuris><b>Start small, then grow.</b> Generate the core first, then add features one request at a time. Smaller steps build cleaner.</Azuris>

      <H2 id="pipelines">The four pipelines</H2>
      <div className="docs-tablewrap">
        <table className="docs-table">
          <thead><tr><th>Pipeline</th><th>Typical time</th><th>Best for</th></tr></thead>
          <tbody>{PIPES.map(([n, t, b]) => <tr key={n}><td>{n}</td><td>{t}</td><td>{b}</td></tr>)}</tbody>
        </table>
      </div>

      <H2 id="iterate">Iterating</H2>
      <ul>
        <li>Ask for <strong>one change at a time</strong> and say where: &ldquo;on the start screen, make the title larger&rdquo;.</li>
        <li>If something breaks, describe what you expected and what happened instead.</li>
        <li>When a version works, keep it, and build the next idea on top of it.</li>
      </ul>
    </DocsShell>
  );
}
