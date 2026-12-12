import { FavoriteRepository } from '../repository/favorite.repository'
import { SortUtils } from '../utils/SortUtils';

export const FavoriteService = {
  async listUserFavorites(params: ProjectListParams) {
    return FavoriteRepository.findByUserId(params.user, SortUtils.parseSortString(params.sortBy))
  },

  async toggleFavorite(userId: string, projectId: string) {
    const existing = await FavoriteRepository.findByUserAndProject(userId, projectId)

    if (existing) {
      await FavoriteRepository.remove(existing._id.toString())
      return { success: true, isFavorite: false, message: 'Removido dos favoritos' }
    }

    await FavoriteRepository.create(userId, projectId)
    return { success: true, isFavorite: true, message: 'Adicionado aos favoritos' }
  }
}