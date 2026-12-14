import { AuthorizationError } from '~~/shared/types/errors';
import { ProjectService } from '../../services/project.service';

export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, "id");

  if (!id) {
       throw createError({ statusCode: 404, statusMessage: 'Projeto não encontrado'  })
  }

  const body = await readBody(event) as ProjectDTO;
  if (id !== body._id) {
       throw createError({ statusCode: 422, statusMessage: "Parametros de requisiçâo invàlidos>" })
  }
  try {
    const newProject = await ProjectService.update(event.context.user, body);
    setResponseStatus(event, 201)
    return newProject;
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return createError({ statusCode: 403, statusMessage: error.message });
    }

    return createError({ statusCode: 500, statusMessage: String(error) });
  }
});
