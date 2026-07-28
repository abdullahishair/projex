// routes/dashboard.ts
import type { FastifyPluginAsync, FastifyReply, FastifyRequest } from "fastify";
import type { RequestParamsId } from "../../shared/types/requestParams.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import projectController from "./project.controller.js";

const projectWebRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get(
    "/projects",
    { preHandler: authMiddleware },
    projectController.projectsWebController,
  );

  fastify.get<{ Params: RequestParamsId }>(
    "/projects/:id",
    { preHandler: authMiddleware },
    projectController.updateProjectWebController,
  );
};

export default projectWebRoutes;
