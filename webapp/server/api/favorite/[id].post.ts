import { FavoriteService } from "../../services/favorite.service";

export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, "id");
  if (!id) {
       throw createError({ statusCode: 404, statusMessage: 'Projeto não encontrado'  })
  }
  try {
    return FavoriteService.toggleFavorite(event.context.user, id)
  }  catch (error) {
    if (error instanceof Error) {
      return createError({ statusCode: 500, statusMessage: error.message });
    }

    return createError({ statusCode: 500, statusMessage: String(error) });
  }
});
