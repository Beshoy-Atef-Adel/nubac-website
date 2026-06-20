import { NextRequest, NextResponse } from "next/server";
import { saveSubmission } from "@/lib/store";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    if (!name || !email || !phone || !service) {
      return NextResponse.json(
        { error: "Name, email, phone, and service are required" },
        { status: 400 }
      );
    }

    const entry = await saveSubmission({ name, email, phone, service, message: message || "" });
    return NextResponse.json({ ok: true, id: entry.id });
  } catch {
    return NextResponse.json({ error: "Failed to save submission" }, { status: 500 });
  }
}
