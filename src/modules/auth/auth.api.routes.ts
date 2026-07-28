import type { FastifyInstance } from "fastify";
import authControllers from "./auth.controller.js";

const authApiRoutes = (fastify: FastifyInstance) => {
  // handle login post
  fastify.post("/login", authControllers.loginMemberController);
  // handle logout
  fastify.get("/logout", authControllers.logoutMemberController);
};

export default authApiRoutes;
