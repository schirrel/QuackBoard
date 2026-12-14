import { ProjectService } from '#server/services/project.service';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");

  if (!id) {
    throw createError({ statusCode: 404, statusMessage: 'Projeto não encontrado' });
  }
  try {
    await ProjectService.delete(event.context.user, id);
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return createError({ statusCode: 403, statusMessage: error.message });
    }

    return createError({ statusCode: 500, statusMessage: String(error) });
  }
});
