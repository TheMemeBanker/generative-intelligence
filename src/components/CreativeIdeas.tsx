"use client";

const ideas = [
  { icon: "pencil", text: "Drawing app where lines..." },
  { icon: "snake", text: "Snake game where the sn..." },
  { icon: "cloud", text: "Weather app that sugges..." },
  { icon: "puzzle", text: "Word association game w..." },
];

interface CreativeIdeasProps {
  onSelectIdea: (idea: string) => void;
}

const fullIdeas: Record<string, string> = {
  "Drawing app where lines...": "Drawing app where lines can have different colors, brush sizes, and you can save your artwork",
  "Snake game where the sn...": "Snake game where the snake grows when eating food and the game gets progressively faster",
  "Weather app that sugges...": "Weather app that suggests outfit recommendations based on the current weather conditions",
  "Word association game w...": "Word association game with multiplayer support and scoring system",
};

export default function CreativeIdeas({ onSelectIdea }: CreativeIdeasProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case "pencil":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        );
      case "snake":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case "cloud":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
          </svg>
        );
      case "puzzle":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        <span className="text-white font-semibold text-lg">Creative Ideas</span>
      </div>
      <p className="text-gray-500 text-sm mb-4">Try one of these creative ideas:</p>

      <div className="flex flex-wrap gap-3">
        {ideas.map((idea, index) => (
          <button
            key={index}
            onClick={() => onSelectIdea(fullIdeas[idea.text] || idea.text)}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#0e1230] border border-[#2a3166] rounded-full text-sm text-gray-300 hover:border-orange-500/50 hover:text-white hover:bg-[#1f1f2a] transition-all"
          >
            {getIcon(idea.icon)}
            <span>{idea.text}</span>
          </button>
        ))}
      </div>

      <button className="flex items-center gap-2 mt-5 text-orange-500 text-sm font-medium hover:text-orange-400 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        Get More Inspiration
      </button>
    </div>
  );
}
