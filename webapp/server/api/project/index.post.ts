import { ProjectSchema } from "../../models/project.schema";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  try {
    return await new ProjectSchema(body).save();
  } catch (error) {
    return error;
  }
});
