import { defineMongooseModel } from '#nuxt/mongoose'

export const ProjectSchema = defineMongooseModel({
  name: 'Project',
  schema: {
    name: { type: String, required: true },
    client: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: false },
  },
  options: {
    collection: 'projects_collection', // Ensure it uses the correct collection name
  },
})