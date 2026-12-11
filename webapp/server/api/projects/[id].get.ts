// export default defineEventHandler((event) => {
//   const query = getQuery(event)

//   return query
// })



// import { ProjectSchema } from "../../models/project.schema";

// export default defineEventHandler(async (event) => {
//   const body = await readBody(event);
//   try {
//     return await new ProjectSchema(body).save();
//   } catch (error) {
//     return error;
//   }
// });

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')
  return ProjectSchema.findById(id);
})