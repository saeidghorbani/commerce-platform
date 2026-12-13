"use server";

import { delay } from "@/shared/lib/utils";
import { redirect } from "next/navigation";

export async function login(
  previousState: { success: boolean; message: string },
  formData: FormData,
) {
  try {
    console.log({ previousState, formData });
    // check auth
    // if credentials are wrong
    const credentialsAreWrong = false; // is fake for now
    if (credentialsAreWrong) return { success: false, message: "login failed" };

    // create session
    // set Cookie
    await delay();
    redirect("/");
  } catch (error) {
    // logger.log(error)
    throw error;
  }
}
