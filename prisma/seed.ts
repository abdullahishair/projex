import "dotenv/config";
import prisma from "../src/lib/prisma";
import { Debbuger } from "../src/debug/debbug";

import { defaultMember } from "./default/member";
import { defaultProjects } from "./default/projects";
function main() {
  try {
    (async () => {
      const member = await prisma.member.create({
        data: {
          ...defaultMember,
        },
      });

      const projects = defaultProjects.map((project) => ({
        member_id: member.id,
        ...project,
      }));

      await prisma.project.createMany({ data: projects });

      Debbuger.debbugLoggerInfo("new seed created");
    })();
  } catch (error) {
    Debbuger.debbugError(error, "seeding Error");
  }
}

main();
