import type { FastifyInstance } from "fastify";
import authControllers from "./auth.controller.js";
const {authWebController}= authControllers

const authWebRoutes = (fastify: FastifyInstance) => {
  // render login page  get request
  fastify.get("/login",authWebController)
}

export default authWebRoutes;
