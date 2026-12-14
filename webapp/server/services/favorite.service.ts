import type { Favorite } from '#shared/types'
import { FavoriteRepository } from '#server/repository/favorite.repository'
import { SortUtils } from '#server/utils/SortUtils'
import { BaseService } from './base.service'
class _FavoriteService extends BaseService<string, Favorite> {
  constructor() {
    super(FavoriteRepository)
  }
  async listUserFavorites(params: ProjectListParams) {
    return this.repository.findByUserId(params.userId, SortUtils.parseSortString(params.sortBy))
  }

  async toggleFavorite(userId: string, projectId: string) {
    const existing = await (this.repository as typeof FavoriteRepository).findByUserAndProject(
      userId,
      projectId
    )

    if (existing) {
      await this.repository.delete(existing._id.toString())
      return { success: true, isFavorite: false, message: 'Removido dos favoritos' }
    }

    await this.repository.create({ userId, projectId })
    return { success: true, isFavorite: true, message: 'Adicionado aos favoritos' }
  }
}

export const FavoriteService = new _FavoriteService()
