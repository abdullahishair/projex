import type { FastifyReply, FastifyRequest } from "fastify";

export function notFoundMiddleware(req: FastifyRequest, reply: FastifyReply) {
  return reply.status(404).view("notfound.ejs")
    
}
