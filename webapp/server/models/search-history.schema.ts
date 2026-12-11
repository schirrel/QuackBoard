import { defineMongooseModel } from '#nuxt/mongoose'

 const SearchHistorySchema = defineMongooseModel({
  name: 'RecentSearch',
  schema: {
    userId: { type: String, required: true },
    query: { type: String, required: true },
  },
  options: {
    collection: 'recent_search_collection',
    timestamps: true
  },
})

export { SearchHistorySchema }