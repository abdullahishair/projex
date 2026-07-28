// utils/jwt.js
import jwt from "jsonwebtoken";
import { env } from "../../../configs/env.js";
const { JWT_SECRET } = env;

export function signAccessToken(payload: { role: string; id: string }) {
  return jwt.sign(payload, JWT_SECRET!, { expiresIn: "15m" }); // short-lived access token
}
