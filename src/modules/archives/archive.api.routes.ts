import type { FastifyPluginAsync } from "fastify";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import type { RequestParamsId } from "../../shared/types/requestParams.js";
import archiveController from "./archive.controller.js";
const { restoreArchiveController, deleteArchiveController } = archiveController;

const archiveApiRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.post<{ Params: RequestParamsId }>(
    "/archives/:id",
    { preHandler: authMiddleware },
    restoreArchiveController,
  );

  fastify.delete<{ Params: RequestParamsId }>(
    "/archives/:id",
    { preHandler: authMiddleware },
    deleteArchiveController,
  );
};

export default archiveApiRoutes;
