import { defineMongooseModel } from '#nuxt/mongoose'
import { COLLECTION_NAMES } from './collections'

export const SearchHistorySchemaModel = defineMongooseModel<SearchHistory>({
  name: 'SearchHistory',
  schema: {
    userId: { type: String, required: true },
    query: { type: String, required: true },
  },
  options: {
    collection: COLLECTION_NAMES.searchHistory,
    timestamps: true
  },
})
