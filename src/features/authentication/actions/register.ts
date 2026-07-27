"use server";

import { RegisterResult } from "../types/register-result";
import { RegisterSchema } from "../validations/register-schema";

type User = {
  name: string;
  email: string;
  password: string;
};

const users: User[] = [];

export async function register(data: unknown): Promise<RegisterResult> {
  const result = RegisterSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
    };
  }

  // TODO
  // check duplicate email

  // hash password

  // save user

  users.push(data as User);

  return {
    success: true,
  };
}
