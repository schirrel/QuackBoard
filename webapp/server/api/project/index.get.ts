import type { ProjectSeachQuery } from "~~/shared/types";
import { FavoriteService } from "../../services/favorite.service";
import { ProjectService } from "../../services/project.service";
export default defineEventHandler(async (event) => {
  const query = getQuery<ProjectSeachQuery>(event);
  const sortBy = query.sortBy ?? "name:asc";
  const onlyFav = query.onlyFav === 'true';
  if (onlyFav) {
    return FavoriteService.listUserFavorites({
      userId: event.context.user,
      sortBy,
    });
  }

  try {
    const result = await ProjectService.list({
      userId: event.context.user,
      sortBy,
      search: query.search,
    });
    return result;
  } catch (error) {
    if (error instanceof Error) {
      return createError({ statusCode: 500, statusMessage: error.message });
    }

    return createError({ statusCode: 500, statusMessage: String(error) });
  }
});
