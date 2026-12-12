import type { ObjectId } from 'mongoose'

export interface Project {
  _id: ObjectId
  user: string
  name: string
  client: string
  createdAt: string
  updatedAt: string
  startDate: string
  endDate: string
}


export interface ProjectListParams {
  user: string,
  sortBy: string
}

export type ProjectDTO = Partial<Project>

export type SortingFunction<T> = (a: T, b: T) => number


export type SortBy =  Record<string, 1 | -1>;