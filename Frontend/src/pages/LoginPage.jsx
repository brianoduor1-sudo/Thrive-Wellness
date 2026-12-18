import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [town, setTown] = useState("Ruiru Hub");

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ email, town });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C2625] flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-3xl border border-[#1A4340]/10 shadow-sm p-7 sm:p-9">
          <div className="text-center mb-6">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D96B38]">
              Welcome Back • Ubuntu Space
            </span>
            <h1 className="font-serif text-3xl font-bold text-[#1A4340] mt-1">
              Sign In to Thrive Wellness
            </h1>
            <p className="text-xs text-[#1C2625]/65 mt-1">
              Continue tracking your bridge journey, mood check-ins, and Kiambu
              circle sessions.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#1A4340] mb-1">
                Email or Phone Handle
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#1A4340]/15 text-sm focus:outline-none focus:border-[#D96B38]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1A4340] mb-1">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#1A4340]/15 text-sm focus:outline-none focus:border-[#D96B38]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1A4340] mb-1">
                Preferred Kiambu Hub
              </label>
              <select
                value={town}
                onChange={(e) => setTown(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#1A4340]/15 text-sm"
              >
                <option>Ruiru Hub</option>
                <option>Thika Hub</option>
                <option>Kiambu Town</option>
                <option>Kikuyu Hub</option>
                <option>Limuru Hub</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#D96B38] hover:bg-[#c25a2a] text-white font-semibold text-sm shadow-sm transition"
            >
              Enter My Wellness Dashboard →
            </button>
          </form>

          <p className="text-center text-xs text-[#1C2625]/70 mt-6">
            New to Thrive Wellness?{" "}
            <Link
              to="/register"
              className="font-bold text-[#1A4340] hover:text-[#D96B38]"
            >
              Create a free confidential account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
