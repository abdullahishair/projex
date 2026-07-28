import type { FastifyPluginAsync } from "fastify";
import dashboardWebRoutes from "./dashboard/dashboard.web.routes.js";
import memberWebRoutes from "./members/member.web.routes.js";
import projectWebRoutes from "./projects/project.web.routes.js";
import archiveWebRoutes from "./archives/archive.web.routes.js";
import memberApiRoutes from "./members/memeber.api.routes.js";
import projectApiRoutes from "./projects/project.api.routes.js";
import archiveApiRoutes from "./archives/archive.api.routes.js";
import authApiRoutes from "./auth/auth.api.routes.js";

// rendering templates

const webRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.register(dashboardWebRoutes);
  fastify.register(memberWebRoutes);
  fastify.register(projectWebRoutes);
  fastify.register(archiveWebRoutes);
};
// action based routes
const apiRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.register(projectApiRoutes);
  fastify.register(memberApiRoutes);
  fastify.register(archiveApiRoutes);
  fastify.register(authApiRoutes, { prefix: "/auth" });
};

export { webRoutes, apiRoutes };
