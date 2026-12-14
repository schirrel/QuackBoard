import { ProjectService } from '#server/services/project.service';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");

  if (!id) {
       throw createError({ statusCode: 404, statusMessage: 'Projeto não encontrado'  })
  }
  let project ;
try {
 project =  await ProjectService.findById(event.context.user, id);
} catch (error) {
  if (error instanceof AuthorizationError) {
    return createError({ statusCode: 403, statusMessage: error.message });
  }

  return createError({  status: 404,
      message: "Projeto não encontrado",});
}

if (!project) {
    throw createError({
      status: 404,
      message: "Projeto não encontrado",
    });
}
return project;
});
