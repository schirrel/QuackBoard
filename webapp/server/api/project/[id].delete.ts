import { ProjectService } from "../../services/project.service";

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id");

  if (!id) {
    throw createError({ statusCode: 404, statusMessage: 'Projeto não encontrado'  });
  }

  await ProjectService.delete(id);
});
