import { ProjectService } from '../../services/project.service';

export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, "id");

  if (!id) {
       throw createError({ statusCode: 404 })
  }

  const body = await readBody(event) as ProjectDTO;
  if (id !== body._id) {
       throw createError({ statusCode: 400 })
  }
  try {
    const newProject = await ProjectService.create(body);
    setResponseStatus(event, 201)
    return newProject;
  } catch (error) {
    return error;
  }
});
