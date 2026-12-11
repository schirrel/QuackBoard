export default defineEventHandler(async (event) => {
  
  const query = getQuery<{ sortBy: string, onlyFav?:boolean }>(event)
  const sortBy = query.sortBy ?? 'name';

  try {
    return await ProjectSchema.find({}).sort(sortBy)
  }
  catch (error) {
    return error
  }
})