"use client";

interface GenerateButtonProps {
  isGenerating: boolean;
  canGenerate: boolean;
  onClick: () => void;
}

export default function GenerateButton({
  isGenerating,
  canGenerate,
  onClick,
}: GenerateButtonProps) {
  return (
    <section className="py-8 px-4">
      <div className="max-w-3xl mx-auto flex justify-center">
        <button
          onClick={onClick}
          disabled={!canGenerate || isGenerating}
          className={`relative px-12 py-4 rounded-xl font-bold text-lg transition-all ${
            canGenerate && !isGenerating
              ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white glow glow-hover"
              : "bg-gray-700 text-gray-400 cursor-not-allowed"
          }`}
        >
          {isGenerating ? (
            <span className="flex items-center gap-3">
              <svg
                className="animate-spin w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Generating...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              Generate!
            </span>
          )}
        </button>
      </div>
      {!canGenerate && !isGenerating && (
        <p className="text-center text-sm text-gray-500 mt-3">
          Connect your wallet and ensure sufficient balance to generate
        </p>
      )}
    </section>
  );
}
