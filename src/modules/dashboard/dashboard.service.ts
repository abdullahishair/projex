import { ProjectStatus } from "@prisma/client";
import prisma from "../../lib/prisma.js";

const findDashboardStats = async () => {
  const [
    totalProjects,
    totalCompletedProjects,
    totalMembers,
    totalArchives,
    recentProjects,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.project.count({
      where: {
        status: ProjectStatus.COMPLETED,
      },
    }),

    prisma.member.count(),
    prisma.archive.count(),
    prisma.project.findMany({
      orderBy: {
        created_at: "desc",
      },
      take: 5,
    }),
  ]);

  return {
    stats: {
      totalProjects,
      totalCompletedProjects,
      totalMembers,
      totalArchives,
    },
    recentProjects,
  };
};

export default {
  findDashboardStats,
};
