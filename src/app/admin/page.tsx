"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Eye,
  Users,
  MessageSquare,
  TrendingUp,
  LogOut,
  BarChart3,
  Mail,
  Phone,
  Clock,
  FileText,
} from "lucide-react";

interface Analytics {
  totalViews: number;
  uniqueVisitors: number;
  viewsToday: number;
  dailyViews: { date: string; count: number }[];
  topPages: { path: string; count: number }[];
}

interface Submission {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  timestamp: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      fetch("/api/analytics").then((r) => {
        if (r.status === 401) {
          router.push("/admin/login");
          throw new Error("unauthorized");
        }
        return r.json();
      }),
      fetch("/api/admin/submissions").then((r) => r.json()),
    ])
      .then(([a, s]) => {
        setAnalytics(a);
        setSubmissions(s.submissions || []);
        setLoading(false);
      })
      .catch(() => {});
  }, [router]);

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center">
        <div className="text-white/40 text-sm">Loading dashboard...</div>
      </div>
    );
  }

  const maxDaily = Math.max(...(analytics?.dailyViews.map((d) => d.count) || [1]), 1);

  return (
    <div className="min-h-screen bg-navy-950">
      {/* Ambient glow */}
      <div className="animate-glow-drift absolute top-20 right-1/4 w-[500px] h-[500px] bg-brand-green-500/[0.03] rounded-full blur-[140px] pointer-events-none" />

      {/* Top bar */}
      <header className="sticky top-0 z-30 bg-navy-950/80 backdrop-blur-md border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="icon-depth w-8 h-8 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-brand-green-400" />
            </div>
            <h1 className="font-[var(--font-heading)] text-lg font-bold text-white">
              NUBAC Admin
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm text-white/50 hover:text-white border border-white/10 rounded-lg hover:bg-white/[0.04] transition-all duration-200"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-8 space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard
            icon={Eye}
            label="Total Page Views"
            value={analytics?.totalViews ?? 0}
          />
          <StatCard
            icon={Users}
            label="Unique Visitors"
            value={analytics?.uniqueVisitors ?? 0}
          />
          <StatCard
            icon={TrendingUp}
            label="Views Today"
            value={analytics?.viewsToday ?? 0}
          />
          <StatCard
            icon={MessageSquare}
            label="Submissions"
            value={submissions.length}
          />
        </div>

        {/* Chart + Top Pages row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* 7-day chart */}
          <div className="lg:col-span-2 glass-card rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-6">
              Visits — Last 7 Days
            </h2>
            <div className="flex items-end gap-2 h-40">
              {analytics?.dailyViews.map((d) => {
                const pct = maxDaily > 0 ? (d.count / maxDaily) * 100 : 0;
                const day = new Date(d.date).toLocaleDateString("en", {
                  weekday: "short",
                });
                return (
                  <div
                    key={d.date}
                    className="flex-1 flex flex-col items-center gap-2"
                  >
                    <span className="text-xs text-white/50 font-medium">
                      {d.count}
                    </span>
                    <div
                      className="w-full bg-brand-green-500/80 rounded-t-md transition-all duration-500 min-h-[4px]"
                      style={{ height: `${Math.max(pct, 3)}%` }}
                    />
                    <span className="text-[10px] text-white/30 uppercase tracking-wider">
                      {day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top Pages */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-5">
              Top Pages
            </h2>
            {analytics?.topPages.length === 0 && (
              <p className="text-white/30 text-sm">No data yet</p>
            )}
            <div className="space-y-3">
              {analytics?.topPages.map((p) => (
                <div key={p.path} className="flex items-center justify-between">
                  <span className="text-sm text-white/60 truncate max-w-[180px]">
                    {p.path}
                  </span>
                  <span className="text-sm font-medium text-brand-green-400">
                    {p.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Submissions */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-6">
            Consultation Submissions
          </h2>
          {submissions.length === 0 ? (
            <p className="text-white/30 text-sm py-8 text-center">
              No submissions yet
            </p>
          ) : (
            <div className="space-y-3">
              {[...submissions].reverse().map((s) => (
                <div key={s.id}>
                  <button
                    onClick={() =>
                      setExpanded(expanded === s.id ? null : s.id)
                    }
                    className="w-full text-left glass-card rounded-xl p-4 hover:bg-white/[0.03] transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="icon-depth w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0">
                          <FileText className="w-4 h-4 text-brand-green-400" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white truncate">
                            {s.name}
                          </p>
                          <p className="text-xs text-white/35 truncate">
                            {s.service}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs text-white/25 flex-shrink-0">
                        {new Date(s.timestamp).toLocaleDateString("en", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </button>

                  {expanded === s.id && (
                    <div className="mt-1 ml-12 glass-card rounded-xl p-5 space-y-3 border border-white/[0.06]">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-3.5 h-3.5 text-brand-green-400/60" />
                        <a
                          href={`mailto:${s.email}`}
                          className="text-white/60 hover:text-white transition-colors"
                        >
                          {s.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-3.5 h-3.5 text-brand-green-400/60" />
                        <a
                          href={`tel:${s.phone}`}
                          className="text-white/60 hover:text-white transition-colors"
                          dir="ltr"
                        >
                          {s.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-3.5 h-3.5 text-brand-green-400/60" />
                        <span className="text-white/40">
                          {new Date(s.timestamp).toLocaleString("en")}
                        </span>
                      </div>
                      {s.message && (
                        <div className="pt-2 border-t border-white/[0.06]">
                          <p className="text-sm text-white/50 leading-relaxed whitespace-pre-wrap">
                            {s.message}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Eye;
  label: string;
  value: number;
}) {
  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="icon-depth w-10 h-10 rounded-lg flex items-center justify-center">
          <Icon className="w-5 h-5 text-brand-green-400" />
        </div>
      </div>
      <p className="text-2xl font-bold text-white mb-1">{value.toLocaleString()}</p>
      <p className="text-xs text-white/35 uppercase tracking-widest font-medium">
        {label}
      </p>
    </div>
  );
}
