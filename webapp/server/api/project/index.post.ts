import { ProjectService } from '#server/services/project.service';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  body.userId = event.context.user;
  try {
    const newProject = await ProjectService.create(body);
    setResponseStatus(event, 201)
    return newProject;
  } catch (error) {
    if (error instanceof Error) {
      return createError({ statusCode: 500, statusMessage: error.message });
    }

    return createError({ statusCode: 500, statusMessage: String(error) });
  }
});
