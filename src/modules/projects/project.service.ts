import type { FastifyRequest } from "fastify";
import prisma from "../../lib/prisma.js";
import { upload } from "../../shared/utilities/upload.js";
import type { MultipartValue } from "@fastify/multipart";
import { ProjectStatus, type Member, type Project } from "@prisma/client";
import type { RequestParamsId } from "../../shared/types/requestParams.js";

const findProjects = async () => {
  try {
    const projects = await prisma.project.findMany();
    return projects;
  } catch (error) {
    return [];
  }
};

const createProject = async (req: FastifyRequest) => {
  const file = await req.file();
  if (!file) {
    throw new Error("file is file is required");
  }

  const buffer = await file.toBuffer();
  // create thumbnail and return url string
  const thumbnailUrl = await upload({
    file: buffer,
    mimeType: file.mimetype,
  });

  // Direct cast – exactly as you had
  const title = (file.fields.title as MultipartValue).value as string;
  const description = (file.fields.description as MultipartValue)
    .value as string;
  const status = (file.fields.status as MultipartValue).value as string;

  await prisma.project.create({
    data: {
      member_id: req.member.id,
      title,
      description,
      status: status.toUpperCase() as ProjectStatus,
      thumbnail: thumbnailUrl,
    },
  });
};
const findProjectById = async (id: string) => {
  return await prisma.project.findFirst({ where: { id } });
};

const deleteProject = async (project: Project) => {
  await prisma.$transaction([
    prisma.archive.create({
      data: {
        member_id: project.member_id,
        title: project.title,
        description: project.description,
        status: project.status,
        thumbnail: project.thumbnail,
      },
    }),

    prisma.project.delete({
      where: { id: project.id },
    }),
  ]);
};

const updateProject = async (
  req: FastifyRequest<{ Params: RequestParamsId }>,
) => {
  const file = await req.file();

  if (!file) {
    throw new Error("file is required");
  }

  const { id } = req.params;

  const existingProject = await findProjectById(id);

  if (!existingProject) {
    throw new Error("project not found");
  }

  // --- Direct casting, same style as create, but with fallbacks ---
  const titleField = file.fields.title as MultipartValue | undefined;
  const descriptionField = file.fields.description as
    | MultipartValue
    | undefined;
  const statusField = file.fields.status as MultipartValue | undefined;

  // If the field is present, take its value; otherwise keep the existing one
  const title =
    (titleField?.value as string | undefined) ?? existingProject.title;
  const description =
    (descriptionField?.value as string | undefined) ??
    existingProject.description;

  // Handle status: only update if provided and valid
  let status = existingProject.status;
  const rawStatus = statusField?.value as string | undefined;
  if (rawStatus) {
    const upper = rawStatus.toUpperCase();
    if (Object.values(ProjectStatus).includes(upper as ProjectStatus)) {
      status = upper as ProjectStatus;
    }
  }

  // Handle thumbnail upload (optional, if a new file is sent)
  let thumbnail = existingProject.thumbnail;
  const buffer = await file.toBuffer();
  if (buffer.length > 0) {
    thumbnail = await upload({
      file: buffer,
      mimeType: file.mimetype,
    });
  }

  await prisma.project.update({
    where: { id },
    data: {
      title,
      description,
      status,
      thumbnail,
    },
  });
};

export default {
  findProjects,
  findProjectById,
  createProject,
  deleteProject,
  updateProject,
};
