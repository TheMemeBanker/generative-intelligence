"use client";

interface HeroSectionProps {
  prompt: string;
  onPromptChange: (value: string) => void;
}

export default function HeroSection({ prompt, onPromptChange }: HeroSectionProps) {
  return (
    <section className="pt-24 pb-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
          Create Anything with{" "}
          <span className="gradient-text">Alchemist AI</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-gray-400 mb-8">
          No coding required. Just describe what you want to build.
        </p>

        {/* Prompt Input */}
        <div className="relative max-w-3xl mx-auto">
          <textarea
            value={prompt}
            onChange={(e) => onPromptChange(e.target.value)}
            placeholder="Describe the app you want to create... (e.g., 'A todo app with dark mode and local storage')"
            className="w-full h-32 px-6 py-4 bg-[#12121a] border border-[#1e1e2e] rounded-xl text-white placeholder-gray-500 resize-none focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
          />
          <div className="absolute bottom-3 right-3 text-sm text-gray-500">
            {prompt.length} characters
          </div>
        </div>
      </div>
    </section>
  );
}
