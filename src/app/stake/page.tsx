"use client";

import Image from "next/image";
import Link from "next/link";
import RewardPool from "@/components/staking/RewardPool";

// Detailed Alchemy Flask SVG Component
const AlchemyFlaskIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="flaskGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f2e3b0" />
        <stop offset="100%" stopColor="#5b70e6" />
      </linearGradient>
      <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fff4cf" />
        <stop offset="100%" stopColor="#5b70e6" />
      </linearGradient>
    </defs>
    {/* Flask body */}
    <path
      d="M9 3h6v5.172a2 2 0 01.586 1.414l3.414 5.828c.857 1.462-.126 3.586-1.828 3.586H6.828c-1.702 0-2.685-2.124-1.828-3.586l3.414-5.828A2 2 0 019 8.172V3z"
      stroke="url(#flaskGradient)"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    {/* Liquid inside */}
    <path
      d="M7.5 14c0-1 1.5-2 4.5-2s4.5 1 4.5 2v3c0 1.5-2 2.5-4.5 2.5S7.5 18.5 7.5 17v-3z"
      fill="url(#liquidGradient)"
      opacity="0.6"
    />
    {/* Bubbles */}
    <circle cx="10" cy="15" r="0.75" fill="#fff4cf" />
    <circle cx="12.5" cy="16.5" r="0.5" fill="#fff4cf" />
    <circle cx="14" cy="14.5" r="0.6" fill="#fff4cf" />
    {/* Flask neck ring */}
    <path d="M9 3h6" stroke="url(#flaskGradient)" strokeWidth="2" strokeLinecap="round" />
    {/* Sparkle */}
    <path d="M17 6l1-1m0 0l1-1m-1 1l1 1m-1-1l-1-1" stroke="#fff4cf" strokeWidth="0.75" strokeLinecap="round" />
  </svg>
);

// Detailed Staking/Lock Icon
const StakingIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="stakingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7389ff" />
        <stop offset="100%" stopColor="#ea580c" />
      </linearGradient>
    </defs>
    {/* Outer ring with notches */}
    <circle cx="12" cy="12" r="9" stroke="url(#stakingGradient)" strokeWidth="1.5" fill="none" />
    <circle cx="12" cy="12" r="6.5" stroke="url(#stakingGradient)" strokeWidth="0.75" fill="none" opacity="0.5" />
    {/* Center token */}
    <circle cx="12" cy="12" r="4" fill="url(#stakingGradient)" opacity="0.2" />
    <circle cx="12" cy="12" r="2.5" fill="url(#stakingGradient)" />
    {/* Lock indicator */}
    <path d="M12 9v2m0 2v2" stroke="#03051a" strokeWidth="1" strokeLinecap="round" />
    {/* Rotation arrows */}
    <path d="M12 2v2m0 16v2M2 12h2m16 0h2" stroke="url(#stakingGradient)" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" stroke="url(#stakingGradient)" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
  </svg>
);

// Detailed Rewards/Spark Icon
const RewardsIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="rewardsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f2e3b0" />
        <stop offset="100%" stopColor="#5b70e6" />
      </linearGradient>
    </defs>
    {/* Main star burst */}
    <path
      d="M12 2l2.4 7.2H22l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6L12 2z"
      fill="url(#rewardsGradient)"
      opacity="0.2"
    />
    <path
      d="M12 2l2.4 7.2H22l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6L12 2z"
      stroke="url(#rewardsGradient)"
      strokeWidth="1.5"
      strokeLinejoin="round"
      fill="none"
    />
    {/* Inner glow */}
    <circle cx="12" cy="11" r="2" fill="url(#rewardsGradient)" />
    {/* Sparkles */}
    <circle cx="6" cy="6" r="0.75" fill="#fff4cf" />
    <circle cx="18" cy="6" r="0.5" fill="#fff4cf" />
    <circle cx="4" cy="14" r="0.5" fill="#fff4cf" />
  </svg>
);

// Detailed Shield/Premium Icon
const PremiumIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="premiumGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#22c55e" />
        <stop offset="100%" stopColor="#16a34a" />
      </linearGradient>
    </defs>
    {/* Shield outline */}
    <path
      d="M12 3l7 3v5c0 5.25-3.5 8.75-7 10-3.5-1.25-7-4.75-7-10V6l7-3z"
      fill="url(#premiumGradient)"
      opacity="0.15"
    />
    <path
      d="M12 3l7 3v5c0 5.25-3.5 8.75-7 10-3.5-1.25-7-4.75-7-10V6l7-3z"
      stroke="url(#premiumGradient)"
      strokeWidth="1.5"
      strokeLinejoin="round"
      fill="none"
    />
    {/* Inner shield */}
    <path
      d="M12 6l4 1.75v3c0 3-2 5-4 5.75-2-.75-4-2.75-4-5.75v-3L12 6z"
      stroke="url(#premiumGradient)"
      strokeWidth="0.75"
      fill="none"
      opacity="0.5"
    />
    {/* Check mark */}
    <path d="M9 11.5l2 2 4-4" stroke="url(#premiumGradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Large Alchemy Icon for Hero
const AlchemyHeroIcon = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="heroFlaskGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7389ff" />
        <stop offset="50%" stopColor="#f2e3b0" />
        <stop offset="100%" stopColor="#5b70e6" />
      </linearGradient>
      <linearGradient id="heroLiquidGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#a3b2ff" stopOpacity="0.8" />
        <stop offset="50%" stopColor="#fff4cf" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#5b70e6" stopOpacity="0.8" />
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    {/* Outer mystical ring */}
    <circle cx="24" cy="24" r="22" stroke="url(#heroFlaskGradient)" strokeWidth="0.5" fill="none" opacity="0.3" />
    <circle cx="24" cy="24" r="20" stroke="url(#heroFlaskGradient)" strokeWidth="0.25" fill="none" opacity="0.2" strokeDasharray="2 4" />
    {/* Flask body */}
    <path
      d="M18 6h12v10.344a4 4 0 011.172 2.828l5.828 9.656c1.5 2.5-.25 6-3.5 6H14.5c-3.25 0-5-3.5-3.5-6l5.828-9.656A4 4 0 0118 16.344V6z"
      stroke="url(#heroFlaskGradient)"
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
      filter="url(#glow)"
    />
    {/* Liquid */}
    <path
      d="M15 28c0-2 3-4 9-4s9 2 9 4v5c0 3-4 5-9 5s-9-2-9-5v-5z"
      fill="url(#heroLiquidGradient)"
    />
    {/* Bubbles */}
    <circle cx="20" cy="30" r="1.5" fill="#a3b2ff" opacity="0.8" />
    <circle cx="25" cy="33" r="1" fill="#fff4cf" opacity="0.9" />
    <circle cx="28" cy="29" r="1.25" fill="#fff4cf" opacity="0.7" />
    <circle cx="22" cy="35" r="0.75" fill="#fff4cf" opacity="0.8" />
    {/* Flask neck */}
    <rect x="18" y="4" width="12" height="3" rx="1" fill="url(#heroFlaskGradient)" opacity="0.3" />
    <path d="M18 6h12" stroke="url(#heroFlaskGradient)" strokeWidth="2.5" strokeLinecap="round" />
    {/* Steam/magic particles */}
    <circle cx="21" cy="12" r="0.5" fill="#fff4cf" opacity="0.6" />
    <circle cx="24" cy="10" r="0.75" fill="#a3b2ff" opacity="0.5" />
    <circle cx="27" cy="13" r="0.5" fill="#fff4cf" opacity="0.7" />
    {/* Sparkles around flask */}
    <g opacity="0.8">
      <path d="M8 20l1.5-1.5M8 20l-1.5 1.5M8 20l1.5 1.5M8 20l-1.5-1.5" stroke="#a3b2ff" strokeWidth="0.75" strokeLinecap="round" />
      <path d="M40 20l1.5-1.5M40 20l-1.5 1.5M40 20l1.5 1.5M40 20l-1.5-1.5" stroke="#fff4cf" strokeWidth="0.75" strokeLinecap="round" />
      <path d="M36 10l1-1M36 10l-1 1M36 10l1 1M36 10l-1-1" stroke="#fff4cf" strokeWidth="0.5" strokeLinecap="round" />
      <path d="M12 10l1-1M12 10l-1 1M12 10l1 1M12 10l-1-1" stroke="#f2e3b0" strokeWidth="0.5" strokeLinecap="round" />
    </g>
  </svg>
);

// Animated connection line component
const ConnectionLine = () => (
  <div className="flex items-center gap-1">
    <div className="w-8 h-[2px] bg-gradient-to-r from-orange-500 to-orange-500/0 rounded-full"></div>
    <svg className="w-6 h-6 text-gray-600" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div className="w-8 h-[2px] bg-gradient-to-r from-purple-500/0 to-purple-500 rounded-full"></div>
  </div>
);

export default function StakePage() {
  return (
    <main className="min-h-screen bg-[#03051a] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-orange-500/3 to-purple-500/3 rounded-full blur-3xl"></div>

        {/* Azarus images - scattered throughout */}
        <div
          className="absolute right-0 top-1/4 w-48 h-48 lg:w-72 lg:h-72 opacity-[0.06]"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        />
        <div
          className="absolute left-0 top-1/2 w-40 h-40 lg:w-56 lg:h-56 opacity-[0.05]"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            transform: 'scaleX(-1)',
          }}
        />
        <div
          className="absolute left-1/4 bottom-20 w-32 h-32 lg:w-48 lg:h-48 opacity-[0.04]"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        />
        <div
          className="absolute right-1/4 bottom-1/3 w-28 h-28 lg:w-40 lg:h-40 opacity-[0.03]"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            transform: 'scaleX(-1)',
          }}
        />
        <div
          className="absolute left-10 top-20 w-24 h-24 lg:w-36 lg:h-36 opacity-[0.04]"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        />
        <div
          className="absolute right-10 bottom-10 w-36 h-36 lg:w-52 lg:h-52 opacity-[0.05]"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            transform: 'scaleX(-1)',
          }}
        />

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-transparent [border-image:linear-gradient(90deg,#7389ff_0%,#7389ff_62%,#ff8a3d_100%)_1] bg-gradient-to-r from-[#121637] via-[#1d2456] to-[#26306e] shadow-[0_1px_24px_rgba(115,137,255,0.18)]">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-4 md:px-6 lg:px-12">
          <div className="flex items-center justify-between h-14 md:h-16">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/brand/g-mark.svg"
                alt=""
                width={32}
                height={28}
                className="w-7 h-auto md:w-8 [image-rendering:pixelated] drop-shadow-[0_0_8px_rgba(115,137,255,0.55)]"
              />
              <span className="font-[family-name:var(--font-pixel)] text-[13px] tracking-[0.04em] text-[#fff4cf] hidden sm:inline">GENERATIVE INTELLIGENCE</span>
              <span className="font-[family-name:var(--font-pixel)] text-sm text-[#fff4cf] sm:hidden">GEN</span>
            </Link>

            <Link
              href="/create/"
              className="flex items-center gap-2 px-3 sm:px-4 py-2 text-gray-300 hover:text-white transition-colors rounded-lg hover:bg-[#1c2147]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="text-sm">Back to App</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="pt-24 sm:pt-28 md:pt-32 px-4 sm:px-6 pb-12 relative z-10">
        <div className="max-w-[600px] mx-auto">

          {/* Status Badge */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-gradient-to-r from-orange-500/10 to-purple-500/10 border border-orange-500/20 rounded-full backdrop-blur-sm">
              <div className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ember-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-ember-500"></span>
              </div>
              <span className="text-sm font-medium bg-gradient-to-r from-orange-400 to-orange-300 bg-clip-text text-transparent">Under Development</span>
            </div>
          </div>

          {/* Main Card */}
          <div className="bg-gradient-to-b from-[#090c24] to-[#060925] border border-[#2a3166] rounded-2xl p-8 sm:p-10 text-center relative overflow-hidden">
            {/* Decorative corner accents */}
            <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-orange-500/20 rounded-tl-2xl"></div>
            <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-purple-500/20 rounded-tr-2xl"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 border-purple-500/20 rounded-bl-2xl"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-orange-500/20 rounded-br-2xl"></div>

            {/* Card glow effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-gradient-to-b from-orange-500/10 to-transparent rounded-full blur-2xl"></div>

            {/* Hero Icon */}
            <div className="relative mb-8">
              <div className="w-28 h-28 mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-purple-500/20 rounded-2xl animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-purple-500/10 rounded-2xl rotate-45 scale-75"></div>
                <div className="absolute inset-1 bg-[#090c24] rounded-xl flex items-center justify-center">
                  <AlchemyHeroIcon className="w-16 h-16" />
                </div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              Staking is Being
              <br />
              <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">Alchemized</span>
            </h1>

            {/* Description */}
            <p className="text-gray-400 text-base sm:text-lg mb-10 max-w-md mx-auto leading-relaxed">
              Stake your <span className="text-orange-400 font-semibold">$GENERATE</span> and earn <span className="text-purple-400 font-semibold">$ALCH</span>, the Alchemist AI token. 241M $ALCH has been set aside to fund the rewards.
            </p>

            {/* Features Preview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <div className="group bg-gradient-to-b from-[#03051a]/80 to-[#03051a]/40 border border-[#2a3166] hover:border-orange-500/30 rounded-xl p-5 transition-all duration-300">
                <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-orange-500/20 to-orange-600/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <StakingIcon className="w-6 h-6" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1.5">Stake $GENERATE</h3>
                <p className="text-gray-500 text-xs leading-relaxed">Lock your $GENERATE in the staking pool</p>
              </div>

              <div className="group bg-gradient-to-b from-[#03051a]/80 to-[#03051a]/40 border border-[#2a3166] hover:border-purple-500/30 rounded-xl p-5 transition-all duration-300">
                <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-purple-500/20 to-purple-600/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <RewardsIcon className="w-6 h-6" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1.5">Earn $ALCH</h3>
                <p className="text-gray-500 text-xs leading-relaxed">Rewards paid from the 241M $ALCH pool</p>
              </div>

              <div className="group bg-gradient-to-b from-[#03051a]/80 to-[#03051a]/40 border border-[#2a3166] hover:border-green-500/30 rounded-xl p-5 transition-all duration-300">
                <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-green-500/20 to-green-600/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <PremiumIcon className="w-6 h-6" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1.5">Premium Access</h3>
                <p className="text-gray-500 text-xs leading-relaxed">Unlock exclusive ecosystem features</p>
              </div>
            </div>

            <RewardPool />

            {/* Progress Indicator */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                <span className="font-medium">Development Progress</span>
                <span className="text-orange-400 font-semibold">75%</span>
              </div>
              <div className="h-2 bg-[#03051a] rounded-full overflow-hidden border border-[#0e1230]">
                <div className="h-full w-3/4 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 rounded-full relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#1a1520] to-[#15101a] border border-[#2a3166] text-gray-300 font-semibold rounded-xl">
                <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
                  <path strokeLinecap="round" strokeWidth="1.5" d="M12 7v5l3 3" />
                </svg>
                <span className="bg-gradient-to-r from-orange-400 to-purple-400 bg-clip-text text-transparent">Coming Soon</span>
              </div>

              <p className="text-gray-600 text-sm">
                Stay tuned for the official launch announcement
              </p>
            </div>
          </div>

          {/* Partnership Badge */}
          <div className="mt-10 flex items-center justify-center gap-3">
            <div className="flex items-center gap-2.5 px-5 py-2.5 bg-gradient-to-r from-[#090c24] to-[#14121a] border border-[#2a3166] rounded-full">
              <Image
                src="/brand/g-mark.svg"
                alt=""
                width={20}
                height={18}
                className="[image-rendering:pixelated]"
              />
              <span className="text-orange-400 text-sm font-medium">$GENERATE</span>
            </div>

            <ConnectionLine />

            <div className="flex items-center gap-2.5 px-5 py-2.5 bg-gradient-to-r from-[#14101a] to-[#090c24] border border-[#3a2a4a] rounded-full">
              <div className="w-[22px] h-[22px] flex items-center justify-center">
                <AlchemyFlaskIcon className="w-5 h-5" />
              </div>
              <span className="text-purple-400 text-sm font-medium">$ALCH</span>
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-gray-600 text-xs mt-10">
            Powered by <span className="text-gray-500">Generative Intelligence</span> × <span className="text-purple-500/70">Alchemist AI</span>
          </p>
        </div>
      </div>

      {/* Shimmer animation */}
      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </main>
  );
}
