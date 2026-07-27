import * as z from "zod";
// const registerSchema = z.object({
//   name: z.string(),
//   email: z.email(),
//   password: z
//     .string()
//     .min(8, "At least 8 characters")
//     .max(32, "At most 32 characters"),
//   confirmPassword: z
//     .string()
//     .min(8, "At least 8 characters")
//     .max(32, "At most 32 characters"),

// });
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[ !"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]).{8,32}$/;

export const RegisterSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(50),

    email: z.email(),

    password: z
      .string()
      .regex(
        passwordRegex,
        "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character.",
      ),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });
