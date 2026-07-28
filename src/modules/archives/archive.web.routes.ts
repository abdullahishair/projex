// routes/dashboard.ts
import type { FastifyPluginAsync } from "fastify";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import archiveController from "./archive.controller.js";

const archiveWebRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get(
    "/archives",
    { preHandler: authMiddleware },
    archiveController.archiveWebController,
  );
};

export default archiveWebRoutes;
