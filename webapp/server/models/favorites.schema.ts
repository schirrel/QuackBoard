import { defineMongooseModel } from '#nuxt/mongoose'
import { Schema } from 'mongoose'

export const FavoriteSchema = defineMongooseModel({
  name: 'Favorite',
  schema: {
    userId: { type: String, required: true, index: true },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true, index: true },
  },
  options: {
    collection: 'favorites_collection',
    timestamps: true
  },
})