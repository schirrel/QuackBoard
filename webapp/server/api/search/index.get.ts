export default defineEventHandler(async (event) => {
    const cookies = parseCookies(event)
    const userId = cookies['session'];
    const query = getQuery<{ text: string }>(event)
  const recentSerch = {
    query: query.text,
    userId
  }
  try {
    return await new SearchHistorySchema(recentSerch).save();
  } catch (error) {
    return error;
  }
});
