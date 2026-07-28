import type { FastifyReply, FastifyRequest } from "fastify";
import type { RequestParamsId } from "../../shared/types/requestParams.js";
import archiveService from "./archive.service.js";





async function restoreArchiveController(
  req: FastifyRequest<{ Params: RequestParamsId }>,
  reply: FastifyReply,
) {
  try {
    const id = req.params.id;

    const archive = await archiveService.findArchiveById(id);

    if (!archive) {
      return reply.status(404).send({
        error: "Archive not found",
      });
    }
    // restore arvhive to projects and delete from archive
    await archiveService.restoreArchive(archive);

    return reply.redirect("/dashboard/archives");
  } catch (error) {
    return reply.status(500).send({
      error: "Internal server error",
    });
  }
}

export async function deleteArchiveController(
  req: FastifyRequest<{ Params: RequestParamsId }>,
  reply: FastifyReply,
) {
  try {
    const { id } = req.params;

    const archive = await archiveService.findArchiveById(id);
    if (!archive) {
      return reply.status(404).send({
        error: "Archive not found",
      });
    }

    // delete archive permenentally
    await archiveService.deleteArchive(id);

    return reply.send({ message: "successsfully deleted this archive" });
  } catch (error) {
    return reply.status(500).send({
      error: "Internal server error",
    });
  }
}


const archiveWebController =async(req:FastifyRequest,reply:FastifyReply)=>{
      const archives = await archiveService.findArchives();
      return reply.view(
        "archives.ejs",
        { title: "archives", member: req.member, archives },
        { layout: "layouts/app.ejs" },
      );
    }

  


export default {
  restoreArchiveController,
  archiveWebController,

  deleteArchiveController,
  
};
