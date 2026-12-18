import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BridgeTracker from "../components/BridgeTracker";
import CopingToolkit from "../components/CopingToolkit";
import { CORE_VALUES, KIAMBU_HUBS } from "../data/wellnessData";

export default function LandingPage() {
  const [stageIndex, setStageIndex] = useState(1);
  const [selectedHub, setSelectedHub] = useState(KIAMBU_HUBS[0]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C2625]">
      <Navbar />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A4340]/8 text-[#1A4340] text-xs font-semibold mb-5">
            <span className="w-2 h-2 rounded-full bg-[#D96B38]" />
            Walking Together • I Am Because We Are
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A4340] leading-tight">
            You Don’t Have to Walk Alone.{" "}
            <span className="text-[#D96B38]">
              Let’s Cross the Bridge Together.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#1C2625]/75 leading-relaxed">
            Community-based mental health support in Kiambu County—walking
            beside you from overwhelming life stress to practical coping skills
            and lasting resilience.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/register"
              className="bg-[#D96B38] hover:bg-[#c25a2a] text-white font-semibold px-6 py-3 rounded-xl shadow-md transition"
            >
              Create Free Member Space →
            </Link>
            <Link
              to="/login"
              className="bg-[#1A4340]/8 hover:bg-[#1A4340]/15 text-[#1A4340] font-semibold px-6 py-3 rounded-xl transition"
            >
              Sign In to Dashboard
            </Link>
          </div>
        </div>

        <div id="journey" className="mt-12">
          <BridgeTracker
            stageIndex={stageIndex}
            onSelectStage={setStageIndex}
          />
        </div>
      </section>

      <section
        id="about"
        className="bg-white border-y border-[#1A4340]/10 py-16"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D96B38]">
              About Thrive Wellness
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#1A4340] mt-2">
              Bridging the Gap Between Silent Struggle & Community Strength
            </h2>
            <p className="mt-4 text-[#1C2625]/80 leading-relaxed">
              Founded to make mental health care accessible, warm, and
              stigma-free across <strong>Kiambu County</strong>, Thrive Wellness
              blends evidence-based coping tools with the African spirit of{" "}
              <strong>Ubuntu</strong>.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CORE_VALUES.map((val) => (
              <div
                key={val.title}
                className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#1A4340]/10"
              >
                <span
                  className={`inline-block text-xs font-bold px-2.5 py-1 rounded-lg ${val.accent}`}
                >
                  {val.quote}
                </span>
                <h3 className="font-serif font-bold text-lg text-[#1A4340] mt-3">
                  {val.title}
                </h3>
                <p className="text-sm text-[#1C2625]/75 mt-1.5 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="toolkit" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <CopingToolkit />
      </section>

      <section id="hubs" className="bg-[#1A4340] text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif text-3xl font-bold">
            Find a Support Circle Near You in Kiambu
          </h2>
          <div className="flex flex-wrap gap-2 mt-6">
            {KIAMBU_HUBS.map((hub) => (
              <button
                key={hub.id}
                onClick={() => setSelectedHub(hub)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  selectedHub.id === hub.id
                    ? "bg-[#D96B38] text-white"
                    : "bg-white/10 text-white/80 hover:bg-white/20"
                }`}
              >
                {hub.town}
              </button>
            ))}
          </div>

          <div className="mt-6 bg-white/10 border border-white/15 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-semibold text-[#E5A93C] uppercase">
                {selectedHub.schedule}
              </span>
              <h3 className="font-serif text-2xl font-bold mt-1">
                {selectedHub.town} — {selectedHub.focus}
              </h3>
              <p className="text-sm text-white/80 mt-2">{selectedHub.venue}</p>
            </div>
            <Link
              to="/register"
              className="shrink-0 bg-[#E5A93C] hover:bg-[#d6992e] text-[#1A4340] font-bold px-6 py-3 rounded-xl text-sm transition"
            >
              Join {selectedHub.town} Circle
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
