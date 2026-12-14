import { AuthorizationError } from '#shared/types/errors';
import { ProjectService } from '#server/services/project.service';
export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, "id");

  if (!id) {
       throw createError({ statusCode: 404, statusMessage: 'Projeto não encontrado'  })
  }

  const body = await readBody(event) as Project;
  if (id !== body._id) {
       throw createError({ statusCode: 422, statusMessage: "Parametros de requisiçâo inválidos" })
  }
  try {
   return await ProjectService.update(event.context.user, body);
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return createError({ statusCode: 403, statusMessage: error.message });
    }

    return createError({ statusCode: 500, statusMessage: String(error) });
  }
});
