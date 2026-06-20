import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/admin-auth";
import { getSubmissions } from "@/lib/store";

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const submissions = await getSubmissions();
  return NextResponse.json({ submissions });
}
