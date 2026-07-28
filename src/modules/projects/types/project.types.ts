import type { ProjectStatus } from "@prisma/client";

export type CreateArchivePayload = {
  title: string;
  description: string;
  status:ProjectStatus
}


