import type { FastifyReply, FastifyRequest } from "fastify";

export function rejectUnauthenticatedRequest(
  req: FastifyRequest,
  reply: FastifyReply,
) {
  if (req.headers["hx-request"]) {
    return reply.header("HX-Redirect", "/auth/login").code(401).send();
  }

  return reply.redirect("/auth/login");
}
