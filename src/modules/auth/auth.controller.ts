import type { FastifyReply, FastifyRequest } from "fastify";
import authServices from "./auth.service.js";
import { comparePassword } from "./utilities/hashPassword.js";
import { signAccessToken } from "./utilities/createToken.js";
import { validateLogin } from "./validators/auth.validation.js";
import { env } from "../../configs/env.js";
const { findUserByEmail } = authServices;

const authWebController = (__: FastifyRequest, reply: FastifyReply) => {
  return reply.view(
    "login.ejs",
    { title: "login page" },
    { layout: "layouts/auth.ejs" },
  );
};

const loginMemberController = async (
  req: FastifyRequest,
  reply: FastifyReply,
) => {
  try {
    // validate user login schema
    const { data, emailError, passwordError } = validateLogin(req);

    if (!data) {
      return reply.status(400).send({ emailError, passwordError });
    }

    // check if user exist
    const { email, password } = data as { email: string; password: string };
    const user = await findUserByEmail(email);
    if (!user) {
      return reply.status(404).send({ error: "invalid email or password" });
    }

    // compare passwords
    const storedPassword = user.password;
    const isMatched = await comparePassword({ password, storedPassword });

    if (!isMatched) {
      return reply.status(400).send({ error: "invalid email or password" });
    }

    // create access token (short lived 15 min token)

    const accessToken = signAccessToken({ id: user.id, role: user.role });
    reply.setCookie("accessToken", accessToken, {
      httpOnly: true,
      secure: env.MODE === "PRODUCTION",
      sameSite: "lax",
      maxAge: 60 * 15, // 15 minutes (seconds)
      path: "/",
    });

    return reply.send({
      message: "Login successful",
    });
  } catch (error) {
    return reply
      .status(500)
      .send({ error: "internal server error please try again" });
  }
};

const logoutMemberController = async (
  req: FastifyRequest,
  reply: FastifyReply,
) => {
  try {
    reply.clearCookie("accessToken", {
      path: "/",
    });

    return reply.redirect("/auth/login");
  } catch (error) {
    return reply.code(500).send({
      error: "Internal server error",
    });
  }
};
export default {
  loginMemberController,
  logoutMemberController,
  authWebController,
};
