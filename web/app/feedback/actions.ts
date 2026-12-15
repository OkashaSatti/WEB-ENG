"use server";

import { saveFeedback } from "@/lib/feedback";
import { revalidatePath } from "next/cache";

export async function submitFeedback(formData: FormData) {
  const name = formData.get("name")?.toString().trim();
  const message = formData.get("message")?.toString().trim();

  if (!name || !message) {
    return;
  }

  await saveFeedback(name, message);

  revalidatePath("/feedback");
}
