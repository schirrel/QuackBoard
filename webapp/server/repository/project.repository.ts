import type { ProjectDTO, ProjectListParams } from "~~/shared/types";
import { ProjectSchema } from "../models/project.schema";
import { SortUtils } from '../utils/SortUtils';

export const ProjectRepository = {
  async findById(id: string) {
    return ProjectSchema.findById(id);
  },
  async list(params: ProjectListParams) {
    return ProjectSchema.where({ user: params.user }).sort(SortUtils.parseSortString(params.sortBy));
  },
  async create(newProject: ProjectDTO) {
    try {
      return await new ProjectSchema(newProject).save();
    } catch (error) {
      return error;
    }
  },
  async remove(id: string) {
    return ProjectSchema.deleteOne({ _id: id })
  }
};
