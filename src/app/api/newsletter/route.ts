import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { email } = await req.json();
  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  // In production: integrate with Mailchimp/SendGrid
  console.log("Newsletter subscription:", email);
  return NextResponse.json({ success: true });
}
