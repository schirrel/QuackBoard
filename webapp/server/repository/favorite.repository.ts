import { COLLECTION_NAMES } from "../models/collections";
import { FavoriteSchema } from "../models/favorites.schema";
import mongoose from "mongoose";

export const FavoriteRepository = {
  async findByUserId(userId: string, sort: Record<string, 1 | -1>) {
    return FavoriteSchema.aggregate([
      { $match: { userId } },
      {
        $lookup: {
          from: COLLECTION_NAMES.projects,
          localField: "projectId",
          foreignField: "_id",
          as: "projectData",
        },
      },
      { $unwind: "$projectData" },
      { $sort: sort },
      {
        $project: {
          _id: "$projectData._id",
          name: "$projectData.name",
          client: "$projectData.client",
          startDate: "$projectData.startDate",
          endDate: "$projectData.endDate",
          favorited: { $literal: true },
          favoritedAt: "$createdAt",
        },
      },
    ]);
  },

  async create(userId: string, projectId: string) {
    return FavoriteSchema.create({
      userId,
      projectId: new mongoose.Types.ObjectId(projectId),
    });
  },

  async remove(id: string) {
    return FavoriteSchema.deleteOne({ _id: id });
  },
  async findByUserAndProject(userId: string, projectId: string) {
  return FavoriteSchema.findOne({
    userId,
    projectId: new mongoose.Types.ObjectId(projectId)
  })
},
};
