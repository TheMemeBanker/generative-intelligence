"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DOC_PAGES, GEN_CA, PAGES, type Icon, type TocItem } from "@/lib/docs";
import { Chev, DocIcon, Ext } from "./Icons";
import CaStrip from "@/components/CaStrip";
import { useWallet } from "@solana/wallet-adapter-react";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";

function WalletBtn() {
  const { connected, publicKey, disconnect } = useWallet();
  const { setVisible } = useWalletModal();
  const a = publicKey?.toBase58();
  return connected && a ? (
    <button type="button" className="docs-topbtn" onClick={() => disconnect()} title="Disconnect wallet">
      <span className="dot" />{a.slice(0, 4)}…{a.slice(-4)}
    </button>
  ) : (
    <button type="button" className="docs-topbtn primary" onClick={() => setVisible(true)}>
      <span className="hide-xs">Connect</span> Wallet
    </button>
  );
}

const norm = (p: string | null) => (p && p !== "/" && !p.endsWith("/") ? `${p}/` : p || "/");

function Nav({ path, onGo }: { path: string; onGo?: () => void }) {
  return (
    <nav className="docs-nav" aria-label="Docs">
      {PAGES.map((p) => {
        const here = norm(path) === p.href;
        const kids = p.href !== "/" && p.toc.length > 0;
        return (
          <div key={p.href}>
            <Link href={p.href} onClick={onGo} aria-current={here ? "page" : undefined}>
              <DocIcon name={p.icon} />
              {p.nav ?? p.title}
              {p.external ? <span className="tail"><Ext /></span> : kids ? <span className="tail"><Chev open={here} /></span> : null}
            </Link>
            {here && kids && (
              <div className="docs-sub">
                {p.toc.map((t) => (
                  <a key={t.id} href={`#${t.id}`} onClick={onGo}>{t.label}</a>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

function Search({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const items = useMemo(() => {
    const all = PAGES.flatMap((p) => [
      { href: p.href, title: p.title, where: p.external ? "App" : "Page" },
      ...p.toc.map((t) => ({ href: `${p.href}#${t.id}`, title: t.label, where: p.title })),
    ]);
    const s = q.trim().toLowerCase();
    return s ? all.filter((i) => `${i.title} ${i.where}`.toLowerCase().includes(s)) : all.slice(0, 12);
  }, [q]);
  useEffect(() => input.current?.focus(), []);
  return (
    <div className="docs-modal" onClick={onClose} role="dialog" aria-modal="true" aria-label="Search the docs">
      <div className="docs-modal-box" onClick={(e) => e.stopPropagation()}>
        <input
          ref={input}
          value={q}
          onChange={(e) => { setQ(e.target.value); setSel(0); }}
          placeholder="Search the docs…"
          aria-label="Search the docs"
          onKeyDown={(e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, items.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
            if (e.key === "Enter" && items[sel]) { window.location.href = items[sel].href; onClose(); }
          }}
        />
        <ul>
          {items.length === 0 && <li style={{ padding: "14px 12px", color: "var(--d-muted)", fontSize: 14 }}>No matches.</li>}
          {items.map((i, n) => (
            <li key={i.href}>
              <a href={i.href} className={n === sel ? "sel" : undefined} onClick={onClose}>
                {i.title}
                <small>{i.where}</small>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CopyPage() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState("");
  const flash = (m: string) => { setDone(m); setOpen(false); window.setTimeout(() => setDone(""), 1600); };
  const copy = async (what: "page" | "link") => {
    const text = what === "link" ? window.location.href.split("#")[0] : (document.querySelector(".docs-article") as HTMLElement | null)?.innerText ?? "";
    try { await navigator.clipboard.writeText(text); flash("Copied"); } catch { flash("Copy failed"); }
  };
  return (
    <div className="docs-copywrap" style={{ position: "relative", marginLeft: "auto" }}>
      <div className="docs-copy">
        <button type="button" onClick={() => copy("page")} aria-label="Copy this page as text">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>
          {done || "Copy"}
        </button>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-label="More copy options" aria-expanded={open}><span style={{ display: "inline-flex", transform: open ? "rotate(180deg)" : undefined }}><Chev open /></span></button>
      </div>
      {open && (
        <div className="docs-copy-menu">
          <button type="button" onClick={() => copy("page")}>Copy page as text</button>
          <button type="button" onClick={() => copy("link")}>Copy link to page</button>
        </div>
      )}
    </div>
  );
}

function Rail({ toc }: { toc: TocItem[] }) {
  const [on, setOn] = useState(toc[0]?.id);
  useEffect(() => {
    const els = toc.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (es) => { const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) setOn(v.target.id); },
      { rootMargin: "-80px 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [toc]);
  return (
    <aside className="docs-rail" aria-label="On this page">
      {toc.length > 0 && (
        <>
          <h5>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h10M4 18h13" /></svg>
            On this page
          </h5>
          {toc.map((t) => <a key={t.id} href={`#${t.id}`} className={on === t.id ? "on" : undefined}>{t.label}</a>)}
        </>
      )}
      <div className="cta">
        <Link href="/create/">Open the generator →</Link>
        <p style={{ color: "var(--d-ink-2)", margin: "6px 0 0", lineHeight: 1.5 }}>Describe an app or game and let GEN build it.</p>
      </div>
    </aside>
  );
}

export default function DocsShell({ title, icon, lede, toc, banner, children }: { title: string; icon: Icon; lede: string; toc: TocItem[]; banner?: React.ReactNode; children: React.ReactNode }) {
  const path = usePathname() ?? "/";
  const [search, setSearch] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const closeSearch = useCallback(() => setSearch(false), []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearch((s) => !s); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const i = DOC_PAGES.findIndex((p) => p.href === norm(path));
  const prev = i > 0 ? DOC_PAGES[i - 1] : null;
  const next = i >= 0 && i < DOC_PAGES.length - 1 ? DOC_PAGES[i + 1] : null;

  return (
    <div className="docs">
      <header className="docs-top">
        <button type="button" className="docs-burger" onClick={() => setDrawer((d) => !d)} aria-label={drawer ? "Close menu" : "Open menu"} aria-expanded={drawer}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">{drawer ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
        </button>
        <Link href="/" className="docs-brand" aria-label="Generative Intelligence docs home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/g-mark.svg" alt="" className="gmark" />
          <b>GENERATIVE INTELLIGENCE</b>
        </Link>
        <button type="button" className="docs-search" onClick={() => setSearch(true)} aria-label="Search the docs">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          Search…
          <kbd>⌘ K</kbd>
        </button>
        <Link href="/create/" className="docs-topbtn ghost">Generate <Ext /></Link>
        <WalletBtn />
      </header>

      {drawer && (
        <div className="docs-drawer">
          <Nav path={path} onGo={() => setDrawer(false)} />
        </div>
      )}

      <div className="docs-grid">
        <aside className="docs-side">
          <Nav path={path} />
          <div className="docs-side-card">
            <div style={{ fontWeight: 700, color: "var(--d-ink)" }}>$GENERATE contract</div>
            {GEN_CA ? <div className="ca">{GEN_CA}</div> : <div style={{ marginTop: 6, lineHeight: 1.5 }}><span style={{ color: "var(--d-ember-2)", fontWeight: 600 }}>Coming soon.</span> Only trust the address posted on this site.</div>}
            <Link href="/docs/token/" style={{ display: "inline-block", marginTop: 10, color: "var(--d-azure-2)", fontWeight: 600 }}>Token details →</Link>
          </div>
        </aside>

        <main className="docs-main">
          <article className="docs-article">
            {path !== "/" && path !== "/docs/token/" && path !== "/docs/token" && <CaStrip className="docs-ca-mobile" />}
            {banner && <figure className="docs-fig"><div className="frame">{banner}</div></figure>}
            <div className="docs-title">
              <DocIcon name={icon} />
              <h1>{title}</h1>
              <CopyPage />
            </div>
            <p className="docs-lede">{lede}</p>
            <div className="docs-prose">{children}</div>
            {(prev || next) && (
              <nav className="docs-pn" aria-label="Previous and next">
                {prev ? <Link href={prev.href}><small>Previous</small><b>{prev.title}</b></Link> : <span />}
                {next ? <Link href={next.href} style={{ textAlign: "right" }}><small>Next</small><b>{next.title}</b></Link> : <span />}
              </nav>
            )}
          </article>
        </main>

        <Rail toc={toc} />
      </div>

      <footer className="docs-foot">
        Generative Intelligence <b>·</b> $GENERATE on Solana <b>·</b> Nothing here is financial advice.
      </footer>
      {search && <Search onClose={closeSearch} />}
    </div>
  );
}
