"use client";

export type PipelineType = "normal" | "fast" | "kimi" | "v4";

interface Pipeline {
  id: PipelineType;
  name: string;
  description: string;
  tag: string;
  tagColor: string;
}

const pipelines: Pipeline[] = [
  {
    id: "normal",
    name: "Normal Pipeline",
    description: "Balanced speed and quality. Takes 3-5 minutes for comprehensive app generation.",
    tag: "Recommended",
    tagColor: "bg-orange-500 text-[#050822]",
  },
  {
    id: "fast",
    name: "Fast Pipeline",
    description: "Optimized for speed. Takes 1-2 minutes for rapid prototyping.",
    tag: "Quick",
    tagColor: "bg-yellow-600 text-white",
  },
  {
    id: "kimi",
    name: "Kimi 2.5 Thinking Pipeline",
    description: "Optimized for understanding context. Takes 6-10 minutes.",
    tag: "Intuitive",
    tagColor: "bg-blue-500 text-white",
  },
  {
    id: "v4",
    name: "GEN V4 Pipeline",
    description: "Optimized for coding tasks. Takes 5-8 minutes.",
    tag: "Fast and optimal for coding",
    tagColor: "bg-green-600 text-white",
  },
];

interface PipelineSelectorProps {
  selected: PipelineType;
  onSelect: (pipeline: PipelineType) => void;
}

export default function PipelineSelector({ selected, onSelect }: PipelineSelectorProps) {
  return (
    <div className="bg-[#090c24] border border-[#2a3166] rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <span className="text-white font-semibold text-lg">Generation Pipeline</span>
      </div>
      <p className="text-gray-500 text-sm mb-5">
        Choose the generation speed and quality balance that works best for you.
      </p>

      <div className="space-y-3">
        {pipelines.map((pipeline) => (
          <label
            key={pipeline.id}
            className={`flex items-start gap-4 p-4 rounded-xl cursor-pointer transition-all ${
              selected === pipeline.id
                ? "bg-orange-500/10 border-2 border-orange-500/50"
                : "bg-[#03051a] border-2 border-transparent hover:border-[#2a3166]"
            }`}
          >
            <input
              type="radio"
              name="pipeline"
              value={pipeline.id}
              checked={selected === pipeline.id}
              onChange={() => onSelect(pipeline.id)}
              className="mt-1 w-5 h-5 accent-orange-500"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-white font-medium text-base">{pipeline.name}</span>
                <span className={`px-2.5 py-1 rounded text-xs font-medium ${pipeline.tagColor}`}>
                  {pipeline.tag}
                </span>
              </div>
              <p className="text-gray-500 text-sm mt-1.5">{pipeline.description}</p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}
