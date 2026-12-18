import React from "react";
import { JOURNEY_STAGES } from "../data/wellnessData";

export default function BridgeTracker({
  stageIndex,
  onSelectStage,
  compact = false,
}) {
  const currentStage = JOURNEY_STAGES[stageIndex] || JOURNEY_STAGES[1];

  return (
    <div className="bg-white rounded-3xl border border-[#1A4340]/10 shadow-sm p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A4340]">
            {compact
              ? "Your Bridge Progress"
              : "Where Are You on Your Journey Today?"}
          </h2>
          <p className="text-sm text-[#1C2625]/65">
            Select your current stage along the bridge to update your support
            focus.
          </p>
        </div>
        <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#E5A93C]/20 text-[#8B5E10]">
          {currentStage.badge}
        </span>
      </div>

      <div className="w-full overflow-hidden rounded-2xl bg-[#FAF7F2] border border-[#1A4340]/10 p-4">
        <svg viewBox="0 0 560 155" className="w-full h-36 sm:h-44">
          <circle cx="475" cy="42" r="24" fill="#E5A93C" opacity="0.28" />
          <circle cx="475" cy="42" r="14" fill="#E5A93C" opacity="0.6" />

          <path
            d="M0 135 Q90 112 175 130 L175 155 L0 155 Z"
            fill="#6E8B5B"
            opacity="0.35"
          />
          <path
            d="M385 130 Q470 112 560 135 L560 155 L385 155 Z"
            fill="#6E8B5B"
            opacity="0.55"
          />

          <path
            d="M135 128 Q280 58 425 128"
            stroke="#1A4340"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M150 136 Q280 78 410 136"
            stroke="#D96B38"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          {[190, 235, 280, 325, 370].map((x, idx) => (
            <line
              key={idx}
              x1={x}
              y1={94 + Math.abs(280 - x) * 0.14}
              x2={x}
              y2={110 + Math.abs(280 - x) * 0.14}
              stroke="#1A4340"
              strokeWidth="2.5"
            />
          ))}

          <g
            style={{
              transform: `translateX(${currentStage.walkerX - 280}px)`,
              transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <circle cx="271" cy="65" r="5.5" fill="#1A4340" />
            <path
              d="M271 72 L271 86 M271 76 L280 79 M271 86 L266 96 M271 86 L276 96"
              stroke="#1A4340"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="289" cy="64" r="5.5" fill="#D96B38" />
            <path
              d="M289 71 L289 86 M289 76 L280 79 M289 86 L284 96 M289 86 L294 96"
              stroke="#D96B38"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-5">
        {JOURNEY_STAGES.map((stage, idx) => {
          const active = idx === stageIndex;
          return (
            <button
              key={stage.id}
              onClick={() => onSelectStage(idx)}
              className={`text-left p-4 rounded-2xl border transition ${
                active
                  ? "bg-[#1A4340] text-white border-[#1A4340] shadow-sm"
                  : "bg-[#FAF7F2] text-[#1C2625] border-[#1A4340]/10 hover:border-[#D96B38]"
              }`}
            >
              <div className="font-bold text-sm">{stage.label}</div>
              <div
                className={`text-xs mt-1 ${
                  active ? "text-white/80" : "text-[#1C2625]/65"
                }`}
              >
                {stage.sub}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 p-5 rounded-2xl bg-[#FAF7F2] border border-[#D96B38]/25">
        <h3 className="font-serif font-bold text-lg text-[#1A4340]">
          {currentStage.title}
        </h3>
        <p className="text-sm text-[#1C2625]/80 mt-1">
          {currentStage.description}
        </p>
        <p className="text-xs font-semibold text-[#6E8B5B] mt-2">
          {currentStage.hubNote}
        </p>
      </div>
    </div>
  );
}
