import type { FastifyPluginAsync } from "fastify";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import memberController from "./member.controller.js";
import type { CreateMemberBody } from "./types/member.types.js";
import type { RequestParamsId } from "../../shared/types/requestParams.js";
const { createMemberController, deleteMemberController } = memberController;
const memberApiRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.post<{ Body: CreateMemberBody }>(
    "/members",
    { preHandler: authMiddleware },
    createMemberController,
  );
  fastify.delete<{ Params: RequestParamsId }>(
    "/members/:id",
    { preHandler: authMiddleware },
    deleteMemberController,
  );
};

export default memberApiRoutes;
