import type { JwtPayload } from "jsonwebtoken";
import jwt from "jsonwebtoken";
import { env } from "../../../configs/env.js";

const { JWT_SECRET } = env;

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, JWT_SECRET!) as JwtPayload;
}
