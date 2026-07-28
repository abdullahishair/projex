import type { FastifyReply, FastifyRequest } from "fastify";
import { env } from "../configs/env.js";

export function errorMiddleware(
  error: Error,
  req: FastifyRequest,
  reply: FastifyReply,
) {
  const errorLog = {
    timestamp: new Date().toISOString(),

    request: {
      method: req.method,
      url: req.url,
      ip: req.ip,
      params: req.params,
      query: req.query,
    },

    error: {
      name: error.name || "UnknownError",
      message: error.message,
      stack: error.stack,
    },
  };
  // log error in terminal in development

  env.MODE === "DEVELOPMENT" && console.error(errorLog);

  return reply.status(500).view("error.ejs", {
    title: "Internal Server Error",
  });
}
