import { COLLECTION_NAMES } from "../models/collections";
import { FavoriteSchemaModel } from "../models/favorites.schema";
import mongoose from "mongoose";
import { BaseRepository } from "./base.repository";

export class _FavoriteRepository extends BaseRepository<string, Favorite> {
  async findByUserId(userId: string, sort: Record<string, 1 | -1>) {
    console.log("_FavoriteRepository.findByUserId")
    return this.schema.aggregate([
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
          image: "$projectData.image",
          favorited: { $literal: true },
          favoritedAt: "$createdAt",
        },
      },
    ]);
  }
  async findByUserAndProject(userId: string, projectId: string) {
    return this.schema.findOne({
      userId,
      projectId: new mongoose.Types.ObjectId(projectId)
    })
  }
}


export const FavoriteRepository = new _FavoriteRepository(FavoriteSchemaModel);