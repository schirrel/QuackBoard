export default defineEventHandler(async () => {
  try {
    return await ProjectSchema.find({})
  }
  catch (error) {
    return error
  }
})