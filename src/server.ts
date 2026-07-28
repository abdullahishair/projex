import "dotenv/config";
import app from "./app.js";
import { env } from "./configs/env.js";
import { Debbuger } from "./debug/debbug.js";
const { debbugLoggerInfo, debbugError } = Debbuger;
const { PORT } = env;
try {
  const serverAddress = await app.listen({ port: PORT, host: "0.0.0.0" });

  debbugLoggerInfo(`server is running on ${serverAddress}`);
} catch (err) {
  debbugError(err, "server startup");
  process.exit(1);
}
