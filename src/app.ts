import fastify from "fastify";
import { errorMiddleware } from "./middleware/errorMiddleware.js";
import fastifyView from "@fastify/view";
import { fileURLToPath } from "node:url";
import ejs from "ejs";
import fastifyStatic from "@fastify/static";
import path from "node:path";
import { requestLoggerMiddleware } from "./middleware/requestLoggerMiddleware.js";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
import multipart, { type MultipartFile } from "@fastify/multipart";
import { fastifyFormbody } from "@fastify/formbody";
import fastifyCookie from "@fastify/cookie";
import authWebRoutes from "./modules/auth/auth.web.routes.js";
import { apiRoutes, webRoutes } from "./modules/index.js";
import { notFoundMiddleware } from "./middleware/notFoundMiddleware.js";

const app = fastify();


// ================= Plugins ==================
// cookie plugin
app.register(fastifyCookie);

// form body plugin setup
app.register(fastifyFormbody);

// multipart content parser plugin (for file upload)
app.register(multipart, {
  limits: {
    fileSize: 5 * 1024 * 1024, // 2MB
    files: 1, // max files allowed per request
    fields: 10, // max other fields per request
  },
});

//Logging request
app.addHook("onResponse", requestLoggerMiddleware);

// EJS templating
app.register(fastifyView, {
  engine: { ejs },
  root: path.join(__dirname, "views"),
  viewExt: "ejs",
});

// Static assets
app.register(fastifyStatic, {
  root: path.join(__dirname, "public"),
  prefix: "/public",
});

// ================== Web Routes =====================
app.register(webRoutes, {
  prefix: "/dashboard",
});


// ===================== Auth Web Routes===================
app.register(authWebRoutes, {
  prefix: "/auth",
});

//=================== Api Routes======================
app.register(apiRoutes, {
  prefix: "/api",
});

//==================== Error,Non Matched Handlers ====================
app.setNotFoundHandler(notFoundMiddleware);
app.setErrorHandler(errorMiddleware);

export default app;
