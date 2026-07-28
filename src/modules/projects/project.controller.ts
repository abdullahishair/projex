import type { FastifyReply, FastifyRequest } from "fastify";
import type { RequestParamsId } from "../../shared/types/requestParams.js";

import projectService from "./project.service.js";

// ─── Create ───────────────────────────────────────────────────────────────
export async function createProjectController(
  req: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    // create project
    await projectService.createProject(req);
    return reply.status(201).send({ message: "new project created" });
  } catch (error) {
    return reply.status(500).send({ error: "Internal server error" });
  }
}
// ─── Delete ───────────────────────────────────────────────────────────────
const deleteProjectController = async (
  req: FastifyRequest<{ Params: RequestParamsId }>,
  reply: FastifyReply,
) => {
  try {
    const { id } = req.params;

    const project = await projectService.findProjectById(id);

    if (!project) {
      return reply.status(404).send({ error: "this project does not exist" });
    }
    // delete project and create archive

    await projectService.deleteProject(project);

    return reply.send({ message: "project deleted successfully" });
  } catch (error) {
    return reply.status(500).send({ error: "Internal server error" });
  }
};

// ─── Update ──────────────────────────────────────────────────────────────
async function updateProjectController(
  req: FastifyRequest<{ Params: RequestParamsId }>,
  reply: FastifyReply,
) {
  try {
    // update project
    await projectService.updateProject(req);

    return reply.status(200).send({ message: "Project updated successfully" });
  } catch (error) {
    return reply.status(500).send({ error: "Internal server error" });
  }
}

const projectsWebController = async (
  req: FastifyRequest,
  reply: FastifyReply,
) => {
  const projects = await projectService.findProjects();

  return reply.view(
    "projects.ejs",
    { title: "projects", member: req.member, projects },
    { layout: "layouts/app.ejs" },
  );
};

const updateProjectWebController = async (
  req: FastifyRequest<{ Params: RequestParamsId }>,
  reply: FastifyReply,
) => {
  const { id } = req.params;
  if (!id) {
    return reply.send("id is required");
  }
  const project = await projectService.findProjectById(id);
  return reply.view(
    "./components/updateProjectForm.ejs",
    {
      project,
      member: req.member,
    },
    { layout: "/layouts/app.ejs" },
  );
};

export default {
  updateProjectController,
  createProjectController,
  deleteProjectController,
  projectsWebController,
  updateProjectWebController,
};
