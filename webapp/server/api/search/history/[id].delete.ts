export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')
  const cookies = parseCookies(event)
  const userId = cookies['session'];
  try {
    return SearchHistorySchema.deleteOne({ userId, _id: id})
  }
  catch (error) {
    return error
  }
})