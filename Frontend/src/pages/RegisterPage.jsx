import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [town, setTown] = useState("Ruiru Hub");
  const [role, setRole] = useState("Community Member");

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ name, email, town, role });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C2625] flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white rounded-3xl border border-[#1A4340]/10 shadow-sm p-7 sm:p-9">
          <div className="text-center mb-6">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#6E8B5B]">
              Step Onto the Bridge
            </span>
            <h1 className="font-serif text-3xl font-bold text-[#1A4340] mt-1">
              Create Your Wellness Space
            </h1>
            <p className="text-xs text-[#1C2625]/65 mt-1">
              Use your first name or a comfortable nickname—your privacy comes
              first.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#1A4340] mb-1">
                First Name or Nickname
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Brian"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#1A4340]/15 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1A4340] mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#1A4340]/15 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#1A4340] mb-1">
                  Kiambu Hub
                </label>
                <select
                  value={town}
                  onChange={(e) => setTown(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#1A4340]/15 text-xs"
                >
                  <option>Ruiru Hub</option>
                  <option>Thika Hub</option>
                  <option>Kiambu Town</option>
                  <option>Kikuyu Hub</option>
                  <option>Limuru Hub</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1A4340] mb-1">
                  I am joining as
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#1A4340]/15 text-xs"
                >
                  <option>Community Member</option>
                  <option>Peer Navigator</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#1A4340] hover:bg-[#143330] text-white font-semibold text-sm transition"
            >
              Start My Journey →
            </button>
          </form>

          <p className="text-center text-xs text-[#1C2625]/70 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="font-bold text-[#D96B38]">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
