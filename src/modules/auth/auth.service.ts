import prisma from "../../lib/prisma.js";

const findUserByEmail = async (email: string) => {
  try {
    const user = await prisma.member.findFirst({ where: { email } });
    return user;
  } catch (error) {
    return null;
  }
};

export default {
  findUserByEmail,
};
