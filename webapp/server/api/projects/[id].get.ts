export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')
  return ProjectSchema.findById(id);
  // implement 404
})