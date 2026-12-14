import { SearchHistoryService } from "~~/server/services/search-history.service";

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id');

  if (!id) {
    throw createError({ statusCode: 404, statusMessage: 'Projeto não encontrado'  });
  }
  try {
    return SearchHistoryService.delete(event.context.user, id);
  }
  catch (error) {
    throw createError(error instanceof Error ? error.message : String(error));
  }
})