import { ProjectService } from '#server/services/project.service';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");

  if (!id) {
       throw createError({ statusCode: 404, statusMessage: 'Projeto não encontrado'  })
  }

  const project = await ProjectService.findById(id);
  if (!project) {
    throw createError({
      status: 404,
      message: "Projeto não encontrado",
    });
  }
  return project;
});
