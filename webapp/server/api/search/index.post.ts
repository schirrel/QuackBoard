import { SearchHistoryService } from "~~/server/services/search-history.service";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  body.userId = event.context.user
  try {
    return await SearchHistoryService.create(body);
  } catch (error) {
    if (error instanceof Error) {
      return createError({ statusCode: 500, statusMessage: error.message });
    }

    return createError({ statusCode: 500, statusMessage: String(error) });
  }
});
