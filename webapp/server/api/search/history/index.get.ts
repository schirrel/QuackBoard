import { SearchHistoryService } from "~~/server/services/search-history.service";

export default defineEventHandler(async (event) => {
  try {
    return SearchHistoryService.findByUserId(event.context.user);
  }
  catch (error) {
    throw createError(error instanceof Error ? error.message : String(error));
  }
})