import { getServerSession, type Session } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";

function getRole(session: Session | null): string {
  return session?.user?.role ?? "";
}

export async function requireAdminOrManager(): Promise<
  { role: string; error?: never } | { role?: never; error: NextResponse }
> {
  const session = await getServerSession(authOptions);
  const role = getRole(session);
  if (!session || !["ADMIN", "MANAGER"].includes(role)) {
    return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  }
  return { role };
}

export async function requireAdmin(): Promise<
  { role: string; error?: never } | { role?: never; error: NextResponse }
> {
  const session = await getServerSession(authOptions);
  const role = getRole(session);
  if (!session || role !== "ADMIN") {
    return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  }
  return { role };
}
