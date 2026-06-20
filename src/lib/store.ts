import fs from "fs";
import path from "path";

// ─── Redis client (production on Vercel) ───

let redis: import("@upstash/redis").Redis | null = null;

async function getRedis() {
  if (redis) return redis;
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    return null;
  }
  const { Redis } = await import("@upstash/redis");
  redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  });
  return redis;
}

// ─── Local JSON fallback (dev without Redis) ───

const DATA_DIR = path.join(process.cwd(), "data");

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function readJSON<T>(filename: string, fallback: T): T {
  ensureDir();
  const file = path.join(DATA_DIR, filename);
  if (!fs.existsSync(file)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(file, "utf-8"));
  } catch {
    return fallback;
  }
}

function writeJSON(filename: string, data: unknown) {
  ensureDir();
  fs.writeFileSync(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2), "utf-8");
}

// ─── Page Views ───

export interface PageView {
  path: string;
  locale: string;
  ipHash: string;
  timestamp: string;
}

export async function recordPageView(view: PageView) {
  const r = await getRedis();
  if (r) {
    const today = view.timestamp.slice(0, 10);
    const pipeline = r.pipeline();
    pipeline.incr("views:total");
    pipeline.incr(`views:day:${today}`);
    pipeline.expire(`views:day:${today}`, 60 * 60 * 24 * 30); // 30 days
    pipeline.sadd("visitors", view.ipHash);
    pipeline.zincrby("pages", 1, view.path);
    await pipeline.exec();
    return;
  }
  // Local fallback
  const views = readJSON<PageView[]>("page-views.json", []);
  views.push(view);
  writeJSON("page-views.json", views);
}

export interface AnalyticsSummary {
  totalViews: number;
  uniqueVisitors: number;
  viewsToday: number;
  dailyViews: { date: string; count: number }[];
  topPages: { path: string; count: number }[];
}

export async function getAnalytics(): Promise<AnalyticsSummary> {
  const r = await getRedis();
  if (r) {
    const now = new Date();
    const todayStr = now.toISOString().slice(0, 10);

    // Fetch all data in parallel
    const pipeline = r.pipeline();
    pipeline.get("views:total");
    pipeline.scard("visitors");
    pipeline.get(`views:day:${todayStr}`);
    // Last 7 days
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      pipeline.get(`views:day:${d.toISOString().slice(0, 10)}`);
    }
    // Top 10 pages
    pipeline.zrange("pages", 0, 9, { rev: true, withScores: true });

    const results = await pipeline.exec();

    const totalViews = (results[0] as number) || 0;
    const uniqueVisitors = (results[1] as number) || 0;
    const viewsToday = (results[2] as number) || 0;

    const dailyViews: { date: string; count: number }[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(now);
      d.setDate(d.getDate() - (6 - i));
      dailyViews.push({
        date: d.toISOString().slice(0, 10),
        count: (results[3 + i] as number) || 0,
      });
    }

    // Parse sorted set results: [member, score, member, score, ...]
    const topPagesRaw = results[10] as (string | number)[] | null;
    const topPages: { path: string; count: number }[] = [];
    if (Array.isArray(topPagesRaw)) {
      for (let i = 0; i < topPagesRaw.length; i += 2) {
        topPages.push({
          path: topPagesRaw[i] as string,
          count: Number(topPagesRaw[i + 1]) || 0,
        });
      }
    }

    return { totalViews, uniqueVisitors, viewsToday, dailyViews, topPages };
  }

  // Local fallback
  const views = readJSON<PageView[]>("page-views.json", []);
  const now = new Date();
  const todayStr = now.toISOString().slice(0, 10);

  const dailyViews: { date: string; count: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().slice(0, 10);
    dailyViews.push({
      date: dateStr,
      count: views.filter((v) => v.timestamp.slice(0, 10) === dateStr).length,
    });
  }

  const pageCounts: Record<string, number> = {};
  for (const v of views) {
    pageCounts[v.path] = (pageCounts[v.path] || 0) + 1;
  }

  return {
    totalViews: views.length,
    uniqueVisitors: new Set(views.map((v) => v.ipHash)).size,
    viewsToday: views.filter((v) => v.timestamp.slice(0, 10) === todayStr).length,
    dailyViews,
    topPages: Object.entries(pageCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([p, count]) => ({ path: p, count })),
  };
}

// ─── Submissions ───

export interface Submission {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  timestamp: string;
}

export async function saveSubmission(sub: Omit<Submission, "id" | "timestamp">) {
  const entry: Submission = {
    ...sub,
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
  };

  const r = await getRedis();
  if (r) {
    await r.lpush("submissions", JSON.stringify(entry));
    return entry;
  }

  // Local fallback
  const subs = readJSON<Submission[]>("submissions.json", []);
  subs.push(entry);
  writeJSON("submissions.json", subs);
  return entry;
}

export async function getSubmissions(): Promise<Submission[]> {
  const r = await getRedis();
  if (r) {
    const raw = await r.lrange("submissions", 0, 199);
    return raw.map((item) => {
      if (typeof item === "string") return JSON.parse(item);
      return item as unknown as Submission;
    });
  }

  // Local fallback
  return readJSON<Submission[]>("submissions.json", []);
}
