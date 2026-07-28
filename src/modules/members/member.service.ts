import type { Member } from "@prisma/client";
import prisma from "../../lib/prisma.js";
import { hashPassword } from "../auth/utilities/hashPassword.js";
import type { CreateMemberBody } from "./types/member.types.js";

const findMembers = async () => {
  try {
    const members = await prisma.member.findMany();
    return members;
  } catch (error) {
    return [];
  }
};

const findMemberByEmail = async (email: string) => {
  return await prisma.member.findFirst({ where: { email } });
};

const createMember = async (member: CreateMemberBody) => {
  const { email, password, role, name } = member;
  await prisma.member.create({
    data: {
      email,
      password: await hashPassword(password),
      role,
      name,
    },
  });
};

const findMemberById = async (id: string) => {
  return await prisma.member.findFirst({ where: { id } });
};

const deleteMember = async (id: string) => {
  await prisma.member.delete({ where: { id } });
};

export default {
  findMembers,
  findMemberByEmail,
  findMemberById,
  createMember,
  deleteMember,
};
