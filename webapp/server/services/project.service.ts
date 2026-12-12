import type { ProjectListParams } from '~~/shared/types';
import { ProjectRepository } from '../repository/project.repository';

export const ProjectService = {

    async findById(id: string) {
        return ProjectRepository.findById(id);
    },
    async list(params: ProjectListParams) {
        return ProjectRepository.list(params);
    },
    async remove(id: string) {
        return ProjectRepository.remove(id);
    }
}