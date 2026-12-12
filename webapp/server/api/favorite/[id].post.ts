import { FavoriteService } from "../../services/favorite.service";

export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, "id");
  if (!id) {
       throw createError({ statusCode: 404 })
  }
  try {
    return FavoriteService.toggleFavorite(event.context.user, id)
  } catch (error) {
    return error;
  }
});
