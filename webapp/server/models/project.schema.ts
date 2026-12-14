import { defineMongooseModel } from '#nuxt/mongoose'
import { COLLECTION_NAMES } from './collections'
 const ProjectSchema = defineMongooseModel({
  name: 'Project',
  schema: {
    userId: { type: String, required: true },
    name: { type: String, required: true },
    client: { type: String, required: true },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true }, // 
    image: { type: String, required: false },
  },
  options: {
    collection: COLLECTION_NAMES.projects,
    timestamps: true },
})

export { ProjectSchema }