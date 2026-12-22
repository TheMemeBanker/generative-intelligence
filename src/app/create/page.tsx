"use client";

import { useState, useCallback } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";
import Header from "@/components/Header";
import InfoPanel from "@/components/InfoPanel";
import PipelineSelector, { PipelineType } from "@/components/PipelineSelector";
import CreativeIdeas from "@/components/CreativeIdeas";
import PromptPreview from "@/components/PromptPreview";
import LoginModal from "@/components/LoginModal";
import CaStrip from "@/components/CaStrip";

export default function Home() {
  const { connected } = useWallet();
  const { setVisible } = useWalletModal();

  // Login modal state (for non-wallet features)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Form state
  const [prompt, setPrompt] = useState("");
  const [selectedPipeline, setSelectedPipeline] = useState<PipelineType>("normal");

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);

  // Check if user can generate
  const canGenerate = prompt.trim().length > 0 && !isGenerating;

  // Handle idea selection
  const handleSelectIdea = useCallback((idea: string) => {
    setPrompt(idea);
  }, []);

  // Handle generate - requires wallet connection
  const handleGenerate = useCallback(() => {
    if (!connected) {
      setVisible(true);
    } else {
      // For now, show login modal for app-specific features
      setIsLoginModalOpen(true);
    }
  }, [connected, setVisible]);

  return (
    <main className="min-h-screen bg-[#03051a]">
      <Header />
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />

      {/* Hero Section */}
      <section className="pt-20 md:pt-24 pb-6 md:pb-10 px-4 md:px-6 lg:px-12 relative overflow-hidden">
        {/* Azarus - hero right */}
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 lg:w-96 lg:h-96 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        />
        {/* Azarus - hero left */}
        <div
          className="absolute left-0 top-1/3 w-48 h-48 lg:w-72 lg:h-72 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            transform: 'scaleX(-1)',
          }}
        />
        {/* Azarus - hero top center */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-0 w-32 h-32 lg:w-48 lg:h-48 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        />
        <div className="max-w-[1400px] mx-auto text-center relative z-10">
          <div className="relative mx-auto mb-4 h-[86px] w-[66px] md:h-[104px] md:w-[80px]">
            <div className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(115,137,255,0.45),transparent_70%)] az-glow" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/azarus.png" alt="Azarus" className="relative h-full w-full rounded-lg border border-[#2a3166] bg-[#000416] object-cover [image-rendering:pixelated]" />
          </div>
          <div className="font-[family-name:var(--font-pixel)] text-[11px] md:text-xs tracking-[0.12em] text-ember-500 mb-3">THE GENERATOR</div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 md:mb-4 px-2">
            Imagine It. Describe It. <span className="bg-gradient-to-r from-[#a3b2ff] via-[#fff4cf] to-[#ffb27a] bg-clip-text text-transparent">Generate It.</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-base lg:text-lg max-w-3xl mx-auto px-2">
            Your vision, our intelligence. From concept to creation in minutes—no code, no limits.
          </p>
          <CaStrip className="mx-auto mt-5 max-w-[720px]" />
        </div>
      </section>

      {/* Main Content - Two Column Layout */}
      <section className="px-4 md:px-6 lg:px-12 pb-8 md:pb-12 relative">
        {/* Azarus - bottom left */}
        <div
          className="absolute left-0 bottom-0 w-48 h-48 lg:w-72 lg:h-72 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            transform: 'scaleX(-1)',
          }}
        />
        {/* Azarus - top right */}
        <div
          className="absolute right-10 top-20 w-40 h-40 lg:w-56 lg:h-56 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        />
        {/* Azarus - center left */}
        <div
          className="absolute left-20 top-1/2 -translate-y-1/2 w-36 h-36 lg:w-52 lg:h-52 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        />
        {/* Azarus - bottom right */}
        <div
          className="absolute right-0 bottom-20 w-44 h-44 lg:w-64 lg:h-64 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            transform: 'scaleX(-1)',
          }}
        />
        {/* Azarus - mid center */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-1/3 w-28 h-28 lg:w-40 lg:h-40 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        />
        {/* Azarus - bottom center */}
        <div
          className="absolute left-1/3 bottom-10 w-32 h-32 lg:w-48 lg:h-48 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            transform: 'scaleX(-1)',
          }}
        />
        {/* Azarus - top left */}
        <div
          className="absolute left-5 top-10 w-24 h-24 lg:w-36 lg:h-36 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        />
        {/* Azarus - right center */}
        <div
          className="absolute right-1/4 top-2/3 w-28 h-28 lg:w-44 lg:h-44 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'url(/azarus.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            transform: 'scaleX(-1)',
          }}
        />
        <div className="max-w-[1400px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
            {/* Left Column */}
            <div className="space-y-4 md:space-y-6">
              <InfoPanel />
              <PipelineSelector
                selected={selectedPipeline}
                onSelect={setSelectedPipeline}
              />
            </div>

            {/* Right Column */}
            <div className="space-y-4 md:space-y-6">
              <PromptPreview
                prompt={prompt}
                onPromptChange={setPrompt}
                isGenerating={isGenerating}
                canGenerate={canGenerate}
                onGenerate={handleGenerate}
              />
              <div className="bg-[#090c24] border border-[#2a3166] rounded-2xl p-6">
                <CreativeIdeas onSelectIdea={handleSelectIdea} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
