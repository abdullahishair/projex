import type { FastifyRequest } from "fastify";
import type { FastifyReply } from "fastify/types/reply.js";
import prisma from "../lib/prisma.js";
import { verifyToken } from "../modules/auth/utilities/verifyToken.js";
import { rejectUnauthenticatedRequest } from "../modules/auth/utilities/redirect.js";
// Routes/paths that should NEVER require authentication

export const authMiddleware = async (
  req: FastifyRequest,
  reply: FastifyReply,
) => {
  try {
    const token = req.cookies.accessToken;

    if (!token) {
      return rejectUnauthenticatedRequest(req, reply);
    }

    const payload = verifyToken(token);
    const { id } = payload as { id: string; role: string };

    const member = await prisma.member.findUnique({ where: { id } });

    if (!member) {
      return reply.redirect("/auth/login");
    }

    req.member = {
      name: member.name,
      email: member.email,
      id: member.id,
      role: member.role,
      created_at: member.created_at,
    };
  } catch {
    return reply.redirect("/auth/login");
  }
};
