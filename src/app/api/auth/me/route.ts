import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  return NextResponse.json(
    {
      authenticated: Boolean(session),
      user: session?.user ?? null,
      scopes: session?.scopes ?? [],
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
