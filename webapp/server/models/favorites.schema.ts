import { defineMongooseModel } from '#nuxt/mongoose'
import { COLLECTION_NAMES } from './collections'
import { Schema } from 'mongoose'

export const FavoriteSchemaModel = defineMongooseModel({
  name: 'Favorite',
  schema: {
    userId: { type: String, required: true, index: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true, index: true },
  },
  options: {
    collection: COLLECTION_NAMES.favorite,
    timestamps: true
  },
})