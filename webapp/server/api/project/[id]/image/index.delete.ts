import { ProjectService } from '#server/services/project.service';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");

  if (!id) {
    throw createError({ statusCode: 404, statusMessage: 'Projeto não encontrado'  });
  }

  await ProjectService.removeImage(event.context.user, id);
});
