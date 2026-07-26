"use client";

export default function InfoPanel() {
  return (
    <div className="bg-[#12121a] border border-[#2a2a3a] rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span className="text-orange-500 font-semibold text-lg">Information</span>
      </div>
      <p className="text-gray-300 text-base leading-relaxed">
        Generative Intelligence is a no-code development platform that lets you create software applications with just a simple description. Our AI eliminates the need for coding expertise, empowering anyone—from beginners to professionals—to generate custom applications on the fly, from simple utilities to fully interactive games.
      </p>
    </div>
  );
}
