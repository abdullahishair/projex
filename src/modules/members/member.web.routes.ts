// routes/dashboard.ts
import type { FastifyPluginAsync } from "fastify";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import memberController from "./member.controller.js";

const memberWebRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get(
    "/members",
    { preHandler: authMiddleware },

    memberController.memberWebController,
  );
};

export default memberWebRoutes;
