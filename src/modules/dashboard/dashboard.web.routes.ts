import type { FastifyPluginAsync } from "fastify";
import dashboardControllers from "./dashboard.controller.js";

import { authMiddleware } from "../../middleware/authMiddleware.js";
// render dashboard page template
const dashboardWebRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get(
    "/",
    { preHandler: authMiddleware },
    dashboardControllers.dashboardWebController,
  );
};

export default dashboardWebRoutes;
