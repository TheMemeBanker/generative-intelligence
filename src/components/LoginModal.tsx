"use client";

import { useState } from "react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AuthState = "idle" | "verifying" | "denied";
type AuthMethod = "email" | "wallet";

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [activeTab, setActiveTab] = useState<"email" | "wallet">("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authState, setAuthState] = useState<AuthState>("idle");
  const [authMethod, setAuthMethod] = useState<AuthMethod>("email");

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setAuthMethod("email");
    setAuthState("verifying");

    // Simulate verification then deny
    setTimeout(() => {
      setAuthState("denied");
    }, 2500);
  };

  const handleWalletConnect = (walletName: string) => {
    setAuthMethod("wallet");
    setAuthState("verifying");

    // Simulate wallet connection attempt then deny
    setTimeout(() => {
      setAuthState("denied");
    }, 2000);
  };

  const resetAndClose = () => {
    setAuthState("idle");
    setEmail("");
    setPassword("");
    onClose();
  };

  const resetState = () => {
    setAuthState("idle");
    setEmail("");
    setPassword("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={resetAndClose}
      />

      {/* Modal */}
      <div className="relative bg-[#0d0d14] border border-[#2a2a3a] rounded-2xl w-full max-w-md mx-4 overflow-hidden shadow-2xl shadow-black/50">
        {/* Close button */}
        <button
          onClick={resetAndClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors z-10"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {authState === "idle" && (
          <>
            {/* Header */}
            <div className="p-6 pb-0">
              <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
              <p className="text-gray-500 text-sm">Sign in to access Generative Intelligence</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 p-6 pb-4">
              <button
                onClick={() => setActiveTab("email")}
                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
                  activeTab === "email"
                    ? "bg-orange-500 text-white"
                    : "bg-[#1a1a24] text-gray-400 hover:text-white"
                }`}
              >
                Email
              </button>
              <button
                onClick={() => setActiveTab("wallet")}
                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
                  activeTab === "wallet"
                    ? "bg-orange-500 text-white"
                    : "bg-[#1a1a24] text-gray-400 hover:text-white"
                }`}
              >
                Wallet
              </button>
            </div>

            {/* Content */}
            <div className="p-6 pt-2">
              {activeTab === "email" ? (
                <form onSubmit={handleEmailLogin} className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 bg-[#1a1a24] border border-[#2a2a3a] rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full px-4 py-3 bg-[#1a1a24] border border-[#2a2a3a] rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-orange-500/25"
                  >
                    Sign In
                  </button>
                </form>
              ) : (
                <div className="space-y-3">
                  <button
                    onClick={() => handleWalletConnect("Phantom")}
                    className="w-full flex items-center gap-4 p-4 bg-[#1a1a24] border border-[#2a2a3a] rounded-xl hover:border-purple-500/50 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                      </svg>
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-white font-medium group-hover:text-purple-400 transition-colors">Phantom</div>
                      <div className="text-gray-500 text-sm">Solana Wallet</div>
                    </div>
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  <button
                    onClick={() => handleWalletConnect("Solflare")}
                    className="w-full flex items-center gap-4 p-4 bg-[#1a1a24] border border-[#2a2a3a] rounded-xl hover:border-orange-500/50 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                      </svg>
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-white font-medium group-hover:text-orange-400 transition-colors">Solflare</div>
                      <div className="text-gray-500 text-sm">Solana Wallet</div>
                    </div>
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-orange-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  <button
                    onClick={() => handleWalletConnect("Other")}
                    className="w-full flex items-center gap-4 p-4 bg-[#1a1a24] border border-[#2a2a3a] rounded-xl hover:border-gray-500/50 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-white font-medium group-hover:text-gray-300 transition-colors">Other Wallets</div>
                      <div className="text-gray-500 text-sm">WalletConnect & more</div>
                    </div>
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-gray-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {authState === "verifying" && (
          <div className="p-12 flex flex-col items-center justify-center">
            {/* Animated verification */}
            <div className="relative mb-6">
              <div className="w-20 h-20 rounded-full border-4 border-[#2a2a3a] border-t-orange-500 animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              {authMethod === "wallet" ? "Connecting Wallet..." : "Verifying Credentials..."}
            </h3>
            <p className="text-gray-500 text-sm text-center">
              Checking $ALCH Premium status...
            </p>

            {/* Fake progress steps */}
            <div className="mt-6 space-y-2 w-full max-w-xs">
              <div className="flex items-center gap-3 text-sm">
                <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                  <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-green-400">Connection established</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-5 h-5 rounded-full bg-orange-500/20 flex items-center justify-center animate-pulse">
                  <div className="w-2 h-2 rounded-full bg-orange-500" />
                </div>
                <span className="text-orange-400">Verifying membership...</span>
              </div>
            </div>
          </div>
        )}

        {authState === "denied" && (
          <div className="p-8 flex flex-col items-center justify-center">
            {/* Access Denied Animation */}
            <div className="relative mb-6">
              <div className="w-24 h-24 rounded-full bg-red-500/10 flex items-center justify-center animate-pulse">
                <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center">
                  <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">Access Restricted</h3>
            <p className="text-gray-400 text-center mb-6 max-w-xs">
              This platform is exclusively available to <span className="text-orange-500 font-semibold">$ALCH Premium</span> members.
            </p>

            {/* Premium Benefits Box */}
            <div className="w-full bg-gradient-to-br from-orange-500/10 to-yellow-500/5 border border-orange-500/30 rounded-xl p-5 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
                <span className="text-orange-400 font-semibold text-sm">Premium Benefits</span>
              </div>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Unlimited app generations
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Priority processing queue
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Access to all pipeline modes
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="w-full space-y-3">
              <a
                href="https://dexscreener.com/solana/fydf3vkqfbcvntsbi7l7lremrfpmxkbqqgagnpg1hxxd"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-orange-500/25"
              >
                <span>Get $ALCH</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <button
                onClick={resetState}
                className="w-full py-3 text-gray-400 hover:text-white font-medium transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
