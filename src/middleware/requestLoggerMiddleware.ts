import type { FastifyReply, FastifyRequest } from "fastify";
import { Debbuger } from "../debug/debbug.js";
function filterUrl(url: string): boolean {
  const route = url.split("?")[0]; // Remove query string
  const lastSegment = route?.split("/").pop() ?? "";
  return lastSegment.includes(".");
}
export async function requestLoggerMiddleware(
  req: FastifyRequest,
  reply: FastifyReply,
) {
  if (!filterUrl(req.url)) {
    Debbuger.debbugLoggerInfo(
      `REQUEST: ${req.method} ${req.url} -> ${reply.statusCode} ${reply.elapsedTime.toFixed(2).split(".")[0]}ms`,
    );
  }
}
