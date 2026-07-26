"use client";

import { useState } from "react";
import Image from "next/image";
import { useWallet } from "@solana/wallet-adapter-react";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";

export default function Header() {
  const { connected, publicKey, disconnect } = useWallet();
  const { setVisible } = useWalletModal();

  const [isXDropdownOpen, setIsXDropdownOpen] = useState(false);
  const [isTokensDropdownOpen, setIsTokensDropdownOpen] = useState(false);
  const [isStakeDropdownOpen, setIsStakeDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleConnectWallet = () => {
    setVisible(true);
  };

  const handleDisconnect = () => {
    disconnect();
  };

  const shortenAddress = (address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  const closeAllDropdowns = () => {
    setIsXDropdownOpen(false);
    setIsTokensDropdownOpen(false);
    setIsStakeDropdownOpen(false);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    closeAllDropdowns();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f] border-b border-[#1e1e2e]">
      {/* Main Header Bar */}
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-12">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Left: Logo */}
          <div className="flex items-center gap-2 md:gap-3">
            <Image
              src="/logo.png"
              alt="Generative Intelligence Logo"
              width={32}
              height={32}
              className="rounded md:w-10 md:h-10"
            />
            <span className="text-base md:text-xl font-bold text-white tracking-wide hidden sm:inline">GENERATIVE INTELLIGENCE</span>
            <span className="text-base font-bold text-white tracking-wide sm:hidden">GEN</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {/* Stake Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  closeAllDropdowns();
                  setIsStakeDropdownOpen(!isStakeDropdownOpen);
                }}
                className="flex items-center gap-2 px-3 py-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-[#1e1e2e]"
              >
                <span className="text-sm font-medium">Stake</span>
                <svg className={`w-4 h-4 transition-transform ${isStakeDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isStakeDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-[#12121a] border border-[#2a2a3a] rounded-xl shadow-lg overflow-hidden z-50">
                  <a
                    href="https://www.alchemistai.app/stake"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 text-gray-300 hover:text-white hover:bg-[#1e1e2e] transition-colors"
                    onClick={() => setIsStakeDropdownOpen(false)}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-orange-500 font-bold">$ALCH</span>
                      <span className="text-sm text-gray-500">Stake Now</span>
                    </div>
                    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  <a
                    href="/stake"
                    className="flex items-center justify-between px-4 py-3 text-gray-300 hover:text-white hover:bg-[#1e1e2e] transition-colors"
                    onClick={() => setIsStakeDropdownOpen(false)}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-green-500 font-bold">$GEN</span>
                      <span className="text-sm text-gray-500">Stake Now</span>
                    </div>
                    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              )}
            </div>

            {/* Tokens Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  closeAllDropdowns();
                  setIsTokensDropdownOpen(!isTokensDropdownOpen);
                }}
                className="flex items-center gap-2 px-3 py-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-[#1e1e2e]"
              >
                <span className="text-sm font-medium">Tokens</span>
                <svg className={`w-4 h-4 transition-transform ${isTokensDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isTokensDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-[#12121a] border border-[#2a2a3a] rounded-xl shadow-lg overflow-hidden z-50">
                  <a
                    href="https://dexscreener.com/solana/fydf3vkqfbcvntsbi7l7lremrfpmxkbqqgagnpg1hxxd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 text-gray-300 hover:text-white hover:bg-[#1e1e2e] transition-colors"
                    onClick={() => setIsTokensDropdownOpen(false)}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-orange-500 font-bold">$ALCH</span>
                      <span className="text-sm text-gray-500">Dexscreener</span>
                    </div>
                    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  <a
                    href="https://pump.fun/coin/7uerT1tMCury3t6HHhAMbBmq7t75dP9H4T9ug8AKpump"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 text-gray-300 hover:text-white hover:bg-[#1e1e2e] transition-colors"
                    onClick={() => setIsTokensDropdownOpen(false)}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-green-500 font-bold">$GEN</span>
                      <span className="text-sm text-gray-500">Pump.fun</span>
                    </div>
                    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              )}
            </div>

            {/* Docs */}
            <a
              href="https://docs.alchemistai.app/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-[#1e1e2e]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </a>

            {/* X Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  closeAllDropdowns();
                  setIsXDropdownOpen(!isXDropdownOpen);
                }}
                className="flex items-center gap-2 px-3 py-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-[#1e1e2e]"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                <svg className={`w-4 h-4 transition-transform ${isXDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isXDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-[#12121a] border border-[#2a2a3a] rounded-xl shadow-lg overflow-hidden z-50">
                  <a
                    href="https://x.com/alchemistAIapp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-[#1e1e2e] transition-colors"
                    onClick={() => setIsXDropdownOpen(false)}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                    <span className="text-sm font-medium">Alchemist</span>
                  </a>
                  <a
                    href="https://x.com/AzurisALCH"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-[#1e1e2e] transition-colors"
                    onClick={() => setIsXDropdownOpen(false)}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                    <span className="text-sm font-medium">Azuris</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Right side: Connect + Mobile Menu */}
          <div className="flex items-center gap-2">
            {/* Wallet Connection */}
            {connected && publicKey ? (
              <div className="flex items-center gap-1 sm:gap-2">
                <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-[#12121a] border border-[#2a2a3a] rounded-lg">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-sm text-gray-300">{shortenAddress(publicKey.toString())}</span>
                </div>
                <div className="sm:hidden flex items-center gap-1.5 px-2 py-1.5 bg-[#12121a] border border-[#2a2a3a] rounded-lg">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                  <span className="text-xs text-gray-300">{shortenAddress(publicKey.toString())}</span>
                </div>
                <button
                  onClick={handleDisconnect}
                  className="px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg font-medium text-xs sm:text-sm text-gray-400 hover:text-white hover:bg-[#1e1e2e] transition-all"
                >
                  <span className="hidden sm:inline">Disconnect</span>
                  <svg className="w-4 h-4 sm:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            ) : (
              <button
                onClick={handleConnectWallet}
                className="px-3 md:px-5 py-2 md:py-2.5 rounded-lg font-semibold text-xs md:text-sm bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/25 transition-all flex items-center gap-1.5 md:gap-2"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="hidden sm:inline">Connect Wallet</span>
                <span className="sm:hidden">Connect</span>
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-[#1e1e2e]"
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0a0a0f] border-t border-[#1e1e2e] px-4 py-4">
          <div className="space-y-2">
            {/* Stake Section */}
            <div className="bg-[#12121a] rounded-xl p-4">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Stake</h3>
              <a
                href="https://www.alchemistai.app/stake"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2 text-gray-300"
                onClick={closeMobileMenu}
              >
                <div className="flex items-center gap-3">
                  <span className="text-orange-500 font-bold">$ALCH</span>
                  <span className="text-sm text-gray-500">Stake Now</span>
                </div>
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <a
                href="/stake"
                className="flex items-center justify-between py-2 text-gray-300"
                onClick={closeMobileMenu}
              >
                <div className="flex items-center gap-3">
                  <span className="text-green-500 font-bold">$GEN</span>
                  <span className="text-sm text-gray-500">Stake Now</span>
                </div>
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* Tokens Section */}
            <div className="bg-[#12121a] rounded-xl p-4">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Tokens</h3>
              <a
                href="https://dexscreener.com/solana/fydf3vkqfbcvntsbi7l7lremrfpmxkbqqgagnpg1hxxd"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2 text-gray-300"
                onClick={closeMobileMenu}
              >
                <div className="flex items-center gap-3">
                  <span className="text-orange-500 font-bold">$ALCH</span>
                  <span className="text-sm text-gray-500">Dexscreener</span>
                </div>
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <a
                href="https://pump.fun/coin/7uerT1tMCury3t6HHhAMbBmq7t75dP9H4T9ug8AKpump"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2 text-gray-300"
                onClick={closeMobileMenu}
              >
                <div className="flex items-center gap-3">
                  <span className="text-green-500 font-bold">$GEN</span>
                  <span className="text-sm text-gray-500">Pump.fun</span>
                </div>
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            {/* Links Section */}
            <div className="bg-[#12121a] rounded-xl p-4">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Links</h3>
              <a
                href="https://docs.alchemistai.app/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2 text-gray-300"
                onClick={closeMobileMenu}
              >
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span className="text-sm font-medium">Documentation</span>
                </div>
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <a
                href="https://x.com/alchemistAIapp"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2 text-gray-300"
                onClick={closeMobileMenu}
              >
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  <span className="text-sm font-medium">Alchemist on X</span>
                </div>
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <a
                href="https://x.com/AzurisALCH"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-2 text-gray-300"
                onClick={closeMobileMenu}
              >
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  <span className="text-sm font-medium">Azuris on X</span>
                </div>
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
