import type { ObjectId } from "mongoose";

export interface Project {
  _id: ObjectId | string;
  user: string;
  name: string;
  client: string;
  createdAt: string;
  updatedAt: string;
  startDate: string;
  endDate: string;
  favoriteData?: Date;
  favorited?: boolean;
  image?: string;
}

export interface ProjectAPI {
    _id: string
    name?: string
    client?: string
    startDate?: string
    endDate?: string
    image?: string
}

export interface ProjectSeachQuery {
  sortBy: string;
  onlyFav?: boolean | string;
  search?: string;
}
export interface ProjectListParams extends ProjectSeachQuery {
  user: string;
}

export interface SearchHistory {
  _id: string;
  userId: string;
  query: string;
}
export interface MultiPartData {
    data: Buffer;
    name?: string;
    filename?: string;
    type?: string;
}


export type ProjectDTO = Partial<Project> & {
  _id: string
  name: string
};



export type SortingFunction<T> = (a: T, b: T) => number;

export type SortBy = Record<string, 1 | -1>;
