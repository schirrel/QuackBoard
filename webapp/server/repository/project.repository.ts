import type { ProjectDTO, ProjectListParams } from "~~/shared/types";
import { ProjectSchema } from "../models/project.schema";
import { COLLECTION_NAMES } from "../models/collections";
import { SortUtils } from '../utils/SortUtils';

export const ProjectRepository = {
  async findById(id: string) {
    return ProjectSchema.findById(id);
  },
  async list(params: ProjectListParams) {
    const sort = Object.fromEntries(
      Object.entries(SortUtils.parseSortString(params.sortBy)).map(([field, order]) => [
        field.replace(/^projectData\./, ""),
        order,
      ]),
    );
    const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match: Record<string, unknown> = { user: params.user };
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
                    { $eq: ["$userId", params.user] },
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
  },
  async create(newProject: ProjectDTO) {
    try {
      return await new ProjectSchema(newProject).save();
    } catch (error) {
      return error;
    }
  },
  async update(updateProject: ProjectDTO) {
    const { name, client, startDate, endDate, image, _id } = updateProject;
    try {
      return await ProjectSchema.updateOne(
        { _id: _id },
        { $set: { name, client, startDate, endDate, image } }
      )
    } catch (error) {
      return error;
    }
  },
  async setImage(id: string, image: string) {
    try {
      return await ProjectSchema.updateOne(
        { _id: id },
        { $set: { image } }
      )
    } catch (error) {
      return error;
    }
  },
  async remove(id: string) {
    return ProjectSchema.deleteOne({ _id: id })
  }
};
