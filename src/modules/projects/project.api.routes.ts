import type { FastifyPluginAsync } from "fastify";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import projectController from "./project.controller.js";
import type { RequestParamsId } from "../../shared/types/requestParams.js";
const {
  createProjectController,
  deleteProjectController,
  updateProjectController,
} = projectController;

const projectApiRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.post(
    "/projects",
    { preHandler: authMiddleware },
    createProjectController,
  );

  fastify.delete<{ Params: RequestParamsId }>(
    "/projects/:id",
    { preHandler: authMiddleware },
    deleteProjectController,
  );

  fastify.put<{ Params: RequestParamsId }>(
    "/projects/:id",
    { preHandler: authMiddleware },

    updateProjectController,
  );
};

export default projectApiRoutes;
