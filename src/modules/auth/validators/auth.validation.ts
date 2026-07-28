import  type{ FastifyRequest } from "fastify";
import type { SchemaResult } from "../types/auth.types.js";
import { loginSchema } from "../schema/auth.schema.js";


export const validateLogin: (req: FastifyRequest) => SchemaResult = (req) => {
  const { success, data, error } = loginSchema.safeParse(req.body);
  if (!success) {
    const emailError = error.format().email?._errors[0];
    const passwordError = error.format().password?._errors[0];
    return {
      data: null,
      emailError,
      passwordError,
    };
  }

  return {
    data,
    emailError: null,
    passwordError: null,
  };
};