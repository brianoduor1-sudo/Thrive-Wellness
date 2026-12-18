import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#122E2C] text-white/80 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="p-4 rounded-2xl bg-[#D96B38]/20 border border-[#D96B38]/40 text-white text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
          <span>
            <strong>In immediate distress or crisis?</strong> You are not alone.
            Free 24/7 confidential support in Kenya:
          </span>
          <span className="font-bold text-[#E5A93C]">
            Kenya Red Cross: 1199 • Befrienders Kenya: +254 722 178 177
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <div>
            <strong className="text-white">
              THRIVE WELLNESS (THRIVE BRIDGE)
            </strong>{" "}
            • Community-Based Mental Health, Kiambu County
          </div>
          <div>Walking Together • I Am Because We Are</div>
        </div>
      </div>
    </footer>
  );
}
