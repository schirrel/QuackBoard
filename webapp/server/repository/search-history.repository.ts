import { SearchHistorySchema } from '../models/search-history.schema'

export const SearchHistoryRepository = {
  async findByUserId(userId: string) {
    return SearchHistorySchema.where({ userId }).sort('-createdAt')
  },

  async remove(userId:string, id: string) {
    return SearchHistorySchema.deleteOne({ userId, _id: id})
  }
}