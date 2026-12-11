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

export type SortingFunction<T> = (a: T, b: T) => number