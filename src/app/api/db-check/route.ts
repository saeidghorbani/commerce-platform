import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET() {
  const [row] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(users);
  return NextResponse.json({ users: row.count });
}
