import React, { useState, useEffect } from "react";
import { COPING_GUIDES } from "../data/wellnessData";

export default function CopingToolkit() {
  const [lang, setLang] = useState("en");
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathPhase, setBreathPhase] = useState(
    "Tap Start to Calm Your Nervous System",
  );
  const [breathSeconds, setBreathSeconds] = useState(4);
  const [groundedItems, setGroundedItems] = useState([]);

  useEffect(() => {
    if (!isBreathing) {
      setBreathPhase("Tap Start to Calm Your Nervous System");
      setBreathSeconds(4);
      return;
    }
    let phase = "inhale";
    let count = 4;
    setBreathPhase("Inhale Slowly (4s)");
    setBreathSeconds(4);

    const timer = setInterval(() => {
      count -= 1;
      if (count <= 0) {
        if (phase === "inhale") {
          phase = "hold";
          count = 7;
          setBreathPhase("Hold Gently (7s)");
        } else if (phase === "hold") {
          phase = "exhale";
          count = 8;
          setBreathPhase("Exhale Slowly (8s)");
        } else {
          phase = "inhale";
          count = 4;
          setBreathPhase("Inhale Slowly (4s)");
        }
      }
      setBreathSeconds(count);
    }, 1000);

    return () => clearInterval(timer);
  }, [isBreathing]);

  const toggleGroundItem = (idx) => {
    setGroundedItems((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#6E8B5B]">
            Immediate Relief • Practical Skills
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#1A4340] mt-1">
            Interactive Coping Toolkit
          </h2>
        </div>
        <div className="inline-flex rounded-xl bg-white p-1 border border-[#1A4340]/10">
          <button
            onClick={() => setLang("en")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
              lang === "en" ? "bg-[#1A4340] text-white" : "text-[#1A4340]"
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLang("sw")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
              lang === "sw" ? "bg-[#1A4340] text-white" : "text-[#1A4340]"
            }`}
          >
            Kiswahili
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#1A4340] text-white rounded-3xl p-6 shadow-sm">
            <div className="text-xs uppercase tracking-wider text-[#E5A93C] font-semibold">
              4-7-8 Calm Breathing
            </div>
            <h3 className="font-serif text-xl font-bold mt-1">
              Steady Your Heart Rate in 60 Seconds
            </h3>

            <div className="my-6 flex flex-col items-center justify-center">
              <div
                className={`w-28 h-28 rounded-full flex flex-col items-center justify-center border-4 border-[#E5A93C] transition-all duration-1000 ${
                  isBreathing ? "scale-110 bg-[#D96B38]/30" : "bg-white/10"
                }`}
              >
                <span className="font-serif text-3xl font-bold">
                  {breathSeconds}s
                </span>
              </div>
              <p className="mt-3 text-sm font-medium text-white/90">
                {breathPhase}
              </p>
            </div>

            <button
              onClick={() => setIsBreathing((b) => !b)}
              className="w-full py-2.5 rounded-xl bg-[#D96B38] hover:bg-[#c25a2a] font-semibold text-sm transition"
            >
              {isBreathing ? "Pause Exercise" : "Start Guided Breathing"}
            </button>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#1A4340]/10">
            <h3 className="font-serif font-bold text-lg text-[#1A4340]">
              5-4-3-2-1 Sensory Grounding
            </h3>
            <div className="space-y-2 mt-3">
              {[
                "5 things you can see right now",
                "4 things you can physically touch",
                "3 sounds you can hear around you",
                "2 things you can smell",
                "1 slow, deep breath you take for yourself",
              ].map((prompt, idx) => {
                const checked = groundedItems.includes(idx);
                return (
                  <button
                    key={idx}
                    onClick={() => toggleGroundItem(idx)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium border flex items-center justify-between transition ${
                      checked
                        ? "bg-[#6E8B5B]/15 border-[#6E8B5B] text-[#1A4340] line-through"
                        : "bg-[#FAF7F2] border-[#1A4340]/10 text-[#1C2625]"
                    }`}
                  >
                    <span>{prompt}</span>
                    <span>{checked ? "✓" : "○"}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {COPING_GUIDES.map((guide) => (
            <div
              key={guide.id}
              className="bg-white rounded-3xl p-6 border border-[#1A4340]/10"
            >
              <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-[#D96B38]/10 text-[#D96B38]">
                {guide.category}
              </span>
              <h3 className="font-serif font-bold text-lg text-[#1A4340] mt-3">
                {lang === "en" ? guide.enTitle : guide.swTitle}
              </h3>
              <p className="text-sm text-[#1C2625]/75 mt-2.5 leading-relaxed">
                {lang === "en" ? guide.enBody : guide.swBody}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
