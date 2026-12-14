import type { ObjectId } from "mongoose";

export type ModelId = ObjectId | string;

export interface BaseModel {
  _id: ModelId;
  userId: string;
}
export interface Project extends BaseModel {
  name: string
  client: string
  startDate: string
  endDate: string
  image?: string
}

export interface SearchHistory extends BaseModel {
  query: string
}
export interface Favorite extends BaseModel {
  userId: string
  projectId: string
}
export interface ProjectAggregation {
  _id: ModelId;
  userId: string;
  name: string;
  client: string;
  createdAt?: string;
  updatedAt?: string;
  startDate: string;
  endDate: string;
  favoriteData?: Date;
  favorited?: boolean;
  image?: string;
}

export interface ProjectSeachQuery {
  sortBy: string;
  onlyFav?: boolean | string;
  search?: string;
}
export interface ProjectListParams extends ProjectSeachQuery {
  userId: string;
}

export interface MultiPartData {
  data: Buffer;
  name?: string;
  filename?: string;
  type?: string;
}


export interface CreateProjectDTO {
  name: string
  client: string
  startDate: string
  endDate: string
};



export type SortingFunction<T> = (a: T, b: T) => number;

export type SortBy = Record<string, 1 | -1>;
