import type { Archive } from "@prisma/client";
import prisma from "../../lib/prisma.js";

const findArchives = async () => {
  try {
    const archives = await prisma.archive.findMany();
    return archives;
  } catch (error) {
    return [];
  }
};

const findArchiveById = async (id: string) => {
  try {
    const archive = await prisma.archive.findFirst({ where: { id } });
    return archive;
  } catch (error) {
    return null;
  }
};

const restoreArchive = async (archive: Archive) => {
  await prisma.$transaction(async (tx) => {
    // recreate project
    await tx.project.create({
      data: {
        member_id: archive.member_id,
        title: archive.title,
        description: archive.description!,
        thumbnail: archive.thumbnail!,
        status: archive.status,
      },
    });
    // remove archive
    await tx.archive.delete({
      where: {
        id: archive.id,
      },
    });
  });
};

const deleteArchive = async (id: string) => {
  await prisma.archive.delete({ where: { id } });
};

export default {
  deleteArchive,
  restoreArchive,
  findArchiveById,
  findArchives,
};
