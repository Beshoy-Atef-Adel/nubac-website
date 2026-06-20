"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, ArrowRight, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push("/admin");
    } else {
      setError("Invalid password");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center px-6">
      {/* Ambient glow */}
      <div className="animate-glow-drift absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-brand-green-500/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-sm">
        {/* Logo area */}
        <div className="text-center mb-10">
          <div className="icon-depth w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Lock className="w-8 h-8 text-brand-green-400" />
          </div>
          <h1 className="font-[var(--font-heading)] text-2xl font-extrabold text-white mb-2">
            Admin Dashboard
          </h1>
          <p className="text-white/40 text-sm">Enter your password to continue</p>
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-5">
          {error && (
            <div className="flex items-center gap-2 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm text-white/60 mb-2 font-medium">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
              placeholder="Enter admin password"
              className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-5 py-3.5 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-brand-green-500/50 focus:ring-1 focus:ring-brand-green-500/20 transition-all duration-200"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-green-500 text-white font-semibold rounded-xl text-sm hover:bg-brand-green-600 transition-all duration-300 hover:shadow-lg hover:shadow-brand-green-500/20 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : "Sign In"}
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        <p className="text-center text-white/20 text-xs mt-8">
          NUBAC Admin Panel
        </p>
      </div>
    </div>
  );
}
