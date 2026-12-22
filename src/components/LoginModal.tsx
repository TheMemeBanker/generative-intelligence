"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useWallet } from "@solana/wallet-adapter-react";
import { getGenBalance } from "@/lib/getGenBalance";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Shown when a connected wallet presses Generate. Generation is not open yet,
 * so this says so plainly and shows the wallet's $GENERATE balance. It never asks
 * for an email, a password or anything secret.
 */
export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const { publicKey } = useWallet();
  const [balance, setBalance] = useState<number | null>(null);
  const addr = publicKey?.toBase58() ?? null;

  useEffect(() => {
    if (!isOpen || !addr) return;
    let live = true;
    getGenBalance(addr).then((b) => live && setBalance(b)).catch(() => live && setBalance(null));
    // b === null means no $GENERATE CA is set yet
    return () => { live = false; };
  }, [isOpen, addr]);

  useEffect(() => {
    if (!isOpen) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#01020c]/75 backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="ea-title">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[#2a3166] bg-[#090c24] shadow-[0_30px_80px_rgba(0,0,0,0.6)]" onClick={(e) => e.stopPropagation()}>
        <div className="relative h-28 bg-[radial-gradient(ellipse_at_50%_40%,#1d2456,#0b0f2e_60%,#000416)] border-b border-[#1c2147]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/azarus.png" alt="" className="absolute left-1/2 top-3 -translate-x-1/2 h-24 w-auto rounded-md border border-[#2a3166] [image-rendering:pixelated]" />
          <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-lg text-[#a9acd0] hover:bg-[#1c2147] hover:text-white">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <div className="p-6">
          <div className="font-[family-name:var(--font-pixel)] text-[11px] tracking-[0.08em] text-[#7389ff]">EARLY ACCESS</div>
          <h2 id="ea-title" className="mt-2 text-xl font-bold text-white">Generation is opening in stages</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#a9acd0]">
            Your wallet is connected, so you&apos;re ready. When generation opens, your prompt and pipeline choice will be waiting right here.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#1c2147] bg-[#060925] p-3">
              <div className="text-[11px] uppercase tracking-wider text-[#6d71a0]">Wallet</div>
              <div className="mt-1 font-mono text-sm text-white">{addr ? `${addr.slice(0, 4)}…${addr.slice(-4)}` : "Not connected"}</div>
            </div>
            <div className="rounded-xl border border-[#1c2147] bg-[#060925] p-3">
              <div className="text-[11px] uppercase tracking-wider text-[#6d71a0]">$GENERATE balance</div>
              <div className="mt-1 font-mono text-sm text-[#fff4cf]">{balance === null ? "CA soon" : balance.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Link href="/docs/get-started/" onClick={onClose} className="flex-1 rounded-xl bg-orange-500 py-3 text-center text-sm font-semibold text-[#050822] hover:bg-orange-400">
              Read Get Started
            </Link>
            <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-[#2a3166] py-3 text-sm font-semibold text-[#ecebf7] hover:border-[#7389ff]">
              Keep editing
            </button>
          </div>
          <p className="mt-4 text-center text-xs text-[#6d71a0]">We will never ask for your seed phrase, private key or password.</p>
        </div>
      </div>
    </div>
  );
}
