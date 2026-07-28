import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .email("Invalid email address.")
    .trim()
    .toLowerCase()
    .refine(
      (email) => /\.[a-z]{2,}$/i.test(email),
      "Invalid email domain."
    ),

  password: z.string().trim().min(1, "Password is required."),
});

