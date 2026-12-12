import { ProjectService } from '../../services/project.service';

export default defineEventHandler(async (event) => {
  console.log('get id')
  const id = getRouterParam(event, "id");

  console.log('id', id)
  if (!id) {
       throw createError({ statusCode: 404 })
  }

  const project = await ProjectService.findById(id);
  console.log('project', project)
  if (!project) {
    throw createError({
      status: 404,
      message: "Projeto não encontrado",
    });
  }
  return project;
});
