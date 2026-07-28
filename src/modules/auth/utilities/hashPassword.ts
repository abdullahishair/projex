import crypto from "node:crypto";
import bcrypt from "bcrypt";

export  async function hashPassword(password: string) {
  const saltRounds = 10;
  const hash = await bcrypt.hash(password, saltRounds);
  return hash;
}
type Passwords = {
  password: string;
  storedPassword: string;
};

export async function comparePassword(passwords: Passwords) {
  const { password, storedPassword } = passwords;
  const isMatched = await bcrypt.compare(password, storedPassword);
  return isMatched;
}


