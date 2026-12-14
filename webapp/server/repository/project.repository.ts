import type { ModelId, ProjectListParams } from "~~/shared/types";
import { ProjectSchema } from "../models/project.schema";
import { COLLECTION_NAMES } from "../models/collections";
import { SortUtils } from '../utils/SortUtils';
import { BaseRepository } from "./base.repository";

export class _ProjectRepository extends BaseRepository<string, Project> {
  async findByUserId(id: string) {
    return this.schema.find({ userId: id }).limit(5).sort('-updatedAt')
  }
  async list(params: ProjectListParams) {
    const sort = Object.fromEntries(
      Object.entries(SortUtils.parseSortString(params.sortBy)).map(([field, order]) => [
        field.replace(/^projectData\./, ""),
        order,
      ]),
    );
    const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match: Record<string, unknown> = { userId: params.userId };
    if (params.search) {
      match.name = { $regex: escapeRegex(params.search), $options: "i" };
    }
    return ProjectSchema.aggregate([
      { $match: match },
      {
        $lookup: {
          from: COLLECTION_NAMES.favorite,
          let: { projectId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$projectId", "$$projectId"] },
                    { $eq: ["$userId", params.userId] },
                  ],
                },
              },
            },
          ],
          as: "favoriteData",
        },
      },
      { $sort: sort },
      {
        $project: {
          _id: 1,
          name: 1,
          client: 1,
          startDate: 1,
          endDate: 1,
          image: 1,
          favoritedAt: { $arrayElemAt: ["$favoriteData.createdAt", 0] },
          favorited: { $gt: [{ $size: "$favoriteData" }, 0] },
        },
      },
    ]);
  }
  async setImage(id: ModelId, image?: string) {
    try {
      return await ProjectSchema.updateOne(
        { _id: id },
        { $set: { image } }
      )
    } catch (error) {
      return error;   
    }
  }
  async removeImage(id: ModelId) {
    try {
      return await ProjectSchema.updateOne(
        { _id: id },
        { $unset: { image: "" } }
      )
    } catch (error) {
      return error;   
    }
  }
}
export const ProjectRepository = new _ProjectRepository(ProjectSchema);

