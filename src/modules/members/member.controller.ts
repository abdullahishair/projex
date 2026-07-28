import type { FastifyReply } from "fastify";
import type { FastifyRequest } from "fastify/types/request.js";
import type { CreateMemberBody } from "./types/member.types.js";
import { MemberRole } from "@prisma/client";
import type { RequestParamsId } from "../../shared/types/requestParams.js";
import memberService from "./member.service.js";

const createMemberController = async (
  req: FastifyRequest<{ Body: CreateMemberBody }>,
  reply: FastifyReply,
) => {
  try {
    const { name, password, email } = req.body;
    const role =
      (req.body.role?.toUpperCase() as MemberRole) ?? MemberRole.ADMIN;

    // check if this member exist
    const memberExist = await memberService.findMemberByEmail(email);

    if (memberExist) {
      return reply.status(409).send({ error: "this email already is used" });
    }

    // create member

    await memberService.createMember({
      name,
      email,
      password,
      role,
    });

    reply.send({ message: "success" });
  } catch (error) {
    reply.send(500).send({ error: "Internal server error" });
  }
};

// delete member
const deleteMemberController = async (
  req: FastifyRequest<{ Params: RequestParamsId }>,
  reply: FastifyReply,
) => {
  try {
    const { id } = req.params;

    const member = await memberService.findMemberById(id);

    if (!member) {
      return reply.status(404).send({
        error: "this member does not exist",
      });
    }
    // delete memeber

    await memberService.deleteMember(member.id);

    return reply.send({ message: "member deleted successfully" });
  } catch (error) {
    return reply.status(500).send({
      error: "Internal server error",
    });
  }
};

const memberWebController = async (
  req: FastifyRequest,
  reply: FastifyReply,
) => {
  const members = await memberService.findMembers();

  return reply.view(
    "members.ejs",
    { title: "members", member: req.member, members },
    { layout: "layouts/app.ejs" },
  );
};

export default {
  deleteMemberController,
  createMemberController,
  memberWebController,
};
