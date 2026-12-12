import { ProjectSchema } from "../../models/project.schema";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  try {
    const newProject = await new ProjectSchema(body).save();
    setResponseStatus(event, 201)
    return newProject;
  } catch (error) {
    return error;
  }
});
