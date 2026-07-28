import type { FastifyReply, FastifyRequest } from "fastify";
import dashboardService from "./dashboard.service.js";
const {findDashboardStats}= dashboardService
const dashboardWebController = async(req:FastifyRequest,reply:FastifyReply)=>{
     
      const {
        stats: {
          totalArchives,
          totalMembers,
          totalCompletedProjects,
          totalProjects,
        },
        recentProjects,
      } = await findDashboardStats();

      return reply.view(
        "dashboard.ejs",
        {
          title: "Dashboard",
          member: req.member,
          totalArchives,
          totalCompletedProjects,
          totalProjects,
          totalMembers,
          recentProjects,
        },

        { layout: "layouts/app.ejs" },
      );
    }


    export default {
        dashboardWebController
    }
  




