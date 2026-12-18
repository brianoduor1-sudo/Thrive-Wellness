import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BridgeTracker from "../components/BridgeTracker";
import CopingToolkit from "../components/CopingToolkit";
import { useAuth } from "../context/AuthContext";
import { KIAMBU_HUBS } from "../data/wellnessData";

export default function DashboardPage() {
  const { user, updateBridgeStage } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [mood, setMood] = useState("Steady & Hopeful");
  const [journalNote, setJournalNote] = useState("");
  const [checkIns, setCheckIns] = useState([
    {
      id: 1,
      date: "Today • 8:30 AM",
      mood: "Steady & Hopeful",
      note: "Practiced 4-7-8 breathing before heading into town.",
    },
    {
      id: 2,
      date: "Yesterday",
      mood: "Carrying Heavy Stress",
      note: "Shared work pressure in the Ruiru Ubuntu circle—felt much lighter.",
    },
  ]);
  const [rsvpedIds, setRsvpedIds] = useState(["ruiru"]);

  const handleAddCheckIn = (e) => {
    e.preventDefault();
    if (!journalNote.trim()) return;
    setCheckIns([
      { id: Date.now(), date: "Just Now", mood, note: journalNote },
      ...checkIns,
    ]);
    setJournalNote("");
  };

  const toggleRsvp = (id) => {
    setRsvpedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C2625]">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="rounded-3xl bg-[#1A4340] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#E5A93C]">
              {user?.role || "Community Member"} • {user?.town || "Ruiru Hub"}
            </span>
            <h1 className="font-serif text-2xl sm:text-4xl font-bold mt-1">
              Karibu, {user?.name || "Friend"}
            </h1>
            <p className="text-sm text-white/80 mt-1">
              Walking together across the bridge • {user?.streakDays || 5}-day
              check-in streak
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: "overview", label: "Bridge & Check-In" },
              { id: "circles", label: "Kiambu Circles" },
              { id: "toolkit", label: "Coping Toolkit" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                  activeTab === tab.id
                    ? "bg-[#D96B38] text-white"
                    : "bg-white/10 text-white/80 hover:bg-white/20"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "overview" && (
          <div className="mt-8 space-y-8">
            <BridgeTracker
              compact
              stageIndex={user?.bridgeStage ?? 1}
              onSelectStage={updateBridgeStage}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#1A4340]/10">
                <h2 className="font-serif text-xl font-bold text-[#1A4340]">
                  Daily Emotional Check-In
                </h2>
                <p className="text-xs text-[#1C2625]/65 mt-1">
                  How is your mind and heart feeling right now?
                </p>

                <form onSubmit={handleAddCheckIn} className="mt-4 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Steady & Hopeful",
                      "Carrying Heavy Stress",
                      "Anxious / Restless",
                      "Grateful & Grounded",
                    ].map((m) => (
                      <button
                        type="button"
                        key={m}
                        onClick={() => setMood(m)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                          mood === m
                            ? "bg-[#1A4340] text-white border-[#1A4340]"
                            : "bg-[#FAF7F2] border-[#1A4340]/10"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>

                  <textarea
                    rows="3"
                    placeholder="Write a private reflection or one small win from today..."
                    value={journalNote}
                    onChange={(e) => setJournalNote(e.target.value)}
                    className="w-full p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#1A4340]/15 text-sm"
                  />

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#D96B38] hover:bg-[#c25a2a] text-white font-semibold text-sm transition"
                  >
                    Save Private Check-In
                  </button>
                </form>
              </div>

              <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-[#1A4340]/10">
                <h2 className="font-serif text-xl font-bold text-[#1A4340]">
                  Your Recent Reflections
                </h2>
                <div className="mt-4 space-y-3">
                  {checkIns.map((entry) => (
                    <div
                      key={entry.id}
                      className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#1A4340]/10"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#D96B38]">
                          {entry.mood}
                        </span>
                        <span className="text-[#1C2625]/55">{entry.date}</span>
                      </div>
                      <p className="text-sm text-[#1C2625]/85 mt-1.5">
                        {entry.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "circles" && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {KIAMBU_HUBS.map((hub) => {
              const joined = rsvpedIds.includes(hub.id);
              return (
                <div
                  key={hub.id}
                  className="bg-white rounded-3xl p-6 border border-[#1A4340]/10 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-bold uppercase text-[#D96B38]">
                      {hub.schedule}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[#1A4340] mt-1">
                      {hub.town} — {hub.focus}
                    </h3>
                    <p className="text-xs text-[#1C2625]/70 mt-1">
                      {hub.venue}
                    </p>
                    <p className="text-xs font-semibold text-[#6E8B5B] mt-2">
                      Facilitator: {hub.facilitator}
                    </p>
                  </div>

                  <button
                    onClick={() => toggleRsvp(hub.id)}
                    className={`mt-5 w-full py-2.5 rounded-xl text-xs font-bold transition ${
                      joined
                        ? "bg-[#6E8B5B]/20 text-[#476137]"
                        : "bg-[#1A4340] text-white hover:bg-[#143330]"
                    }`}
                  >
                    {joined
                      ? "✓ Seat Reserved for This Week"
                      : "Reserve Spot in Circle"}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "toolkit" && (
          <div className="mt-8">
            <CopingToolkit />
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
