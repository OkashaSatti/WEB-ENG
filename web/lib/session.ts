import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { eq, and, gt } from "drizzle-orm";

import { db } from "@/db/client";
import { sessions, users } from "@/db/schema";

const COOKIE = "session";
const ONE_DAY = 60 * 60 * 24;

function sha256(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

// Create a new session
export async function createSession(userId: number) {
  const token = randomBytes(32).toString("base64url");

  const expiresAt = new Date(
    Date.now() + ONE_DAY * 1000
  );

  await db.insert(sessions).values({
    id: sha256(token),
    userId,
    expiresAt,
  });

  const cookieStore = await cookies();

  cookieStore.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ONE_DAY,
  });
}

// Get currently logged-in user
export async function getCurrentUser() {
  const cookieStore = await cookies();

  const token = cookieStore.get(COOKIE)?.value;

  if (!token) {
    return null;
  }

  const [row] = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
      expiresAt: sessions.expiresAt,
    })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(
      and(
        eq(sessions.id, sha256(token)),
        gt(sessions.expiresAt, new Date())
      )
    );

  if (!row) {
    return null;
  }

  return row;
}

// Destroy current session
export async function destroySession() {
  const cookieStore = await cookies();

  const token = cookieStore.get(COOKIE)?.value;

  if (token) {
    await db
      .delete(sessions)
      .where(eq(sessions.id, sha256(token)));
  }

  cookieStore.delete(COOKIE);
}