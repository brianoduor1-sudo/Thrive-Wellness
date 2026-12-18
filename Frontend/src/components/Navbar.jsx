import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleQuickExit = () => {
    window.location.replace("https://www.google.com");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#1A4340]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#1A4340] flex items-center justify-center shadow-sm">
            <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
              <path
                d="M4 28 Q20 12 36 28"
                stroke="#E5A93C"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="15" cy="14" r="2.8" fill="#FAF7F2" />
              <circle cx="24" cy="13" r="2.8" fill="#D96B38" />
              <path
                d="M13 23 L15 17 L19 19 L23 16 L26 22"
                stroke="#FAF7F2"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <span className="font-serif font-bold text-lg tracking-tight text-[#1A4340] block leading-none">
              THRIVE WELLNESS
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#6E8B5B] font-semibold">
              Thrive Bridge • Kiambu
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#1A4340]/80">
          <Link to="/" className="hover:text-[#D96B38] transition">
            Home
          </Link>
          <a href="/#journey" className="hover:text-[#D96B38] transition">
            The Bridge
          </a>
          <a href="/#toolkit" className="hover:text-[#D96B38] transition">
            Coping Toolkit
          </a>
          <a href="/#hubs" className="hover:text-[#D96B38] transition">
            Kiambu Hubs
          </a>
          {user && (
            <Link
              to="/dashboard"
              className="text-[#D96B38] font-semibold hover:underline"
            >
              My Wellness Space
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleQuickExit}
            title="Immediately leave this page for privacy"
            className="text-xs font-medium text-[#1A4340]/70 hover:text-[#1A4340] px-3 py-2 rounded-lg border border-[#1A4340]/15 hover:bg-[#1A4340]/5 transition"
          >
            Quick Exit
          </button>

          {user ? (
            <>
              <Link
                to="/dashboard"
                className="bg-[#1A4340] hover:bg-[#143330] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="text-xs font-semibold text-[#D96B38] hover:underline px-2"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-xs sm:text-sm font-semibold text-[#1A4340] hover:text-[#D96B38] px-3 py-2 transition"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="bg-[#D96B38] hover:bg-[#c25a2a] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition"
              >
                Join Free
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
