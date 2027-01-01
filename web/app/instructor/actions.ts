
"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import { db } from "@/db/client";
import { bookings } from "@/db/schema";
import { requireInstructor } from "@/lib/auth";

export async function cancelBooking(formData: FormData) {
  await requireInstructor();

  const bookingId = Number(formData.get("bookingId"));

  if (!Number.isInteger(bookingId) || bookingId <= 0) {
    throw new Error("Invalid booking ID");
  }

  await db
    .delete(bookings)
    .where(eq(bookings.id, bookingId));

  revalidatePath("/instructor");
}
