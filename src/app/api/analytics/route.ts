import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import { recordPageView, getAnalytics } from "@/lib/store";
import { isAuthenticated } from "@/lib/admin-auth";

export async function POST(request: NextRequest) {
  try {
    // sendBeacon sends as text/plain, so parse accordingly
    const text = await request.text();
    const body = JSON.parse(text);
    const { path, locale } = body;
    if (!path) {
      return NextResponse.json({ error: "path required" }, { status: 400 });
    }

    // Hash IP for unique visitor approximation
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || "unknown";
    const ipHash = createHash("sha256").update(ip + "nubac-salt").digest("hex").slice(0, 12);

    await recordPageView({
      path,
      locale: locale || "ar",
      ipHash,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to record" }, { status: 500 });
  }
}

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const analytics = await getAnalytics();
  return NextResponse.json(analytics);
}
