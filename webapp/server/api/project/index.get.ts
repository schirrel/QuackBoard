import type { ProjectSeachQuery } from "~~/shared/types";
import { FavoriteService } from "../../services/favorite.service";
import { ProjectService } from "../../services/project.service";
export default defineEventHandler(async (event) => {
  const query = getQuery<ProjectSeachQuery>(event);
  const sortBy = query.sortBy ?? "name:asc";
  const onlyFav = query.onlyFav === 'true';
  if (onlyFav) {
    console.log('onlyFav');
    return FavoriteService.listUserFavorites({
      user: event.context.user,
      sortBy,
    });
  }

  try {
    console.log("default")
    const result = await ProjectService.list({
      user: event.context.user,
      sortBy,
      search: query.search,
    });
    console.log(result);
    return result;
  } catch (error) {
    console.log("Error");
    console.error(error);
    return error;
  }
});
