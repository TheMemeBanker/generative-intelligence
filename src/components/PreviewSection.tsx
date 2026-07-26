"use client";

interface ProcessStep {
  id: number;
  name: string;
  status: "pending" | "active" | "completed";
  description: string;
}

interface PreviewSectionProps {
  isGenerating: boolean;
  progress: number;
  currentStep: number;
  generatedCode: string | null;
}

const processSteps: ProcessStep[] = [
  {
    id: 1,
    name: "Analyzing Prompt",
    status: "pending",
    description: "Understanding your requirements",
  },
  {
    id: 2,
    name: "Designing Architecture",
    status: "pending",
    description: "Planning the app structure",
  },
  {
    id: 3,
    name: "Generating Code",
    status: "pending",
    description: "Writing the application code",
  },
  {
    id: 4,
    name: "Optimizing",
    status: "pending",
    description: "Improving performance and quality",
  },
  {
    id: 5,
    name: "Finalizing",
    status: "pending",
    description: "Preparing your app for preview",
  },
];

export default function PreviewSection({
  isGenerating,
  progress,
  currentStep,
  generatedCode,
}: PreviewSectionProps) {
  const getStepStatus = (stepId: number): "pending" | "active" | "completed" => {
    if (stepId < currentStep) return "completed";
    if (stepId === currentStep) return "active";
    return "pending";
  };

  return (
    <section className="py-8 px-4 pb-16">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Multi-Agentic Process */}
          <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <svg
                className="w-5 h-5 text-purple-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                />
              </svg>
              Multi-Agentic Live Process
            </h2>

            {isGenerating ? (
              <div className="space-y-4">
                {/* Progress Bar */}
                <div className="w-full bg-[#1e1e2e] rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-sm text-gray-400 text-center">
                  {progress}% Complete
                </p>

                {/* Steps */}
                <div className="space-y-3">
                  {processSteps.map((step) => {
                    const status = getStepStatus(step.id);
                    return (
                      <div
                        key={step.id}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                          status === "active"
                            ? "bg-purple-500/10 border border-purple-500/30"
                            : status === "completed"
                            ? "bg-green-500/10"
                            : "bg-[#0a0a0f]"
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            status === "completed"
                              ? "bg-green-500"
                              : status === "active"
                              ? "bg-purple-500 pulse-glow"
                              : "bg-[#1e1e2e]"
                          }`}
                        >
                          {status === "completed" ? (
                            <svg
                              className="w-4 h-4 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          ) : status === "active" ? (
                            <svg
                              className="w-4 h-4 text-white animate-spin"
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
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                              />
                            </svg>
                          ) : (
                            <span className="text-xs text-gray-500">
                              {step.id}
                            </span>
                          )}
                        </div>
                        <div>
                          <p
                            className={`font-medium ${
                              status === "active"
                                ? "text-purple-400"
                                : status === "completed"
                                ? "text-green-400"
                                : "text-gray-500"
                            }`}
                          >
                            {step.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                <svg
                  className="w-16 h-16 mb-4 text-[#1e1e2e]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                  />
                </svg>
                <p>Process will appear here during generation</p>
              </div>
            )}
          </div>

          {/* App Preview */}
          <div className="bg-[#12121a] border border-[#1e1e2e] rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <svg
                className="w-5 h-5 text-purple-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              App Preview
            </h2>

            {generatedCode ? (
              <div className="bg-[#0a0a0f] rounded-lg border border-[#1e1e2e] overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-2 bg-[#1e1e2e] border-b border-[#2e2e3e]">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="ml-2 text-xs text-gray-500">preview</span>
                </div>
                <div className="p-4 h-64 overflow-auto">
                  <pre className="text-sm text-gray-300 font-mono">
                    {generatedCode}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 bg-[#0a0a0f] rounded-lg border border-[#1e1e2e]">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-[#1e1e2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#1e1e2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#1e1e2e]" />
                </div>
                <svg
                  className="w-16 h-16 mb-4 text-[#1e1e2e]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
                <p className="text-gray-500 text-sm">
                  Your generated app will appear here
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
