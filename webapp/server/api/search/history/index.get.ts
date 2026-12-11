export default defineEventHandler(async (event) => {
   const cookies = parseCookies(event)
    const userId = cookies['qbu'];
  try {
    return await SearchHistorySchema.where({ userId }).sort('-timestamp')
  }
  catch (error) {
    return error
  }
})