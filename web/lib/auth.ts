import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";

// Check whether the user is logged in
export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

// Check whether the user is an instructor
export async function requireInstructor() {
  const user = await requireUser();

  if (user.role !== "instructor") {
    notFound();
  }

  return user;
}