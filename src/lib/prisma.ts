import "dotenv/config"

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { env } from "../configs/env.js";


const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
  log:
    env.MODE === "DEVELOPMENT"
      ? ["error", "query", "info", "warn"]
      : ["error", "warn"],
});

export default prisma;
