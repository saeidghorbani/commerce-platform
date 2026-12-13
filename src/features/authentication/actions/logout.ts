import { delay } from "@/shared/lib/utils";
import { redirect } from "next/navigation";

export async function logout() {
  // expire session
  // delete cookie
  await delay();
  redirect("/login");
}
