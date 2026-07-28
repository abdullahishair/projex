import type { MemberRole } from "@prisma/client";
import "fastify";

declare module "fastify" {
  interface FastifyRequest {
    member: {
      email: string;
      name: string;
      id:string
      role:MemberRole
      created_at:Date
    };
  }
}