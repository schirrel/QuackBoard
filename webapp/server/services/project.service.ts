import type { MultiPartData, ProjectListParams } from '~~/shared/types';
import { ProjectRepository } from '../repository/project.repository';
import { removeFile, uploadFile } from "~~/server/services/storage.service";

export const ProjectService = {
    async findById(id: string) {
        return ProjectRepository.findById(id);
    },
    async list(params: ProjectListParams) {
        return ProjectRepository.list(params);
    },
    async deleteOldImage(id: string) {
        const project = await ProjectService.findById(id);
        if(project?.image) {
            await removeFile(project.image as unknown as string)
        }
    },
    async remove(id: string) {
        fireAndForget(ProjectService.deleteOldImage(id));
        return ProjectRepository.remove(id);
    },
    async setImage(id: string, imagerUrl: string) { 
        return ProjectRepository.setImage(id, imagerUrl);
    },
    async update(updateProject: ProjectDTO) {
        return ProjectRepository.update(updateProject);
    },
    async create(newProject: ProjectDTO) {
        return ProjectRepository.create(newProject);
    },
    async uploadImage({ id, userId }: { id: string, userId: string}, formData:  MultiPartData[]) {

        const imagePart = formData?.find((item) => item.type?.includes('image'));
        if (!imagePart || !imagePart.data) {
            throw createError({ statusCode: 400, statusMessage: 'Nenhum arquivo de imagem enviado' })
        }

        await ProjectService.deleteOldImage(id);

        const fileName = imagePart.filename ?? 'arquivo.png'
        const sourceName = fileName.split('.');
        const mimeType = imagePart.type ?? 'image/png'
        const extension = sourceName.pop();
        const timestamp = Date.now() + '.';
        const finalName = id + timestamp + '.' + extension;
        const file = new File([new Uint8Array(imagePart.data)], finalName, { type: mimeType })
        const imagerUrl = await uploadFile({ id, userId }, file);
        const updated =  await ProjectRepository.setImage(id, imagerUrl);

        return updated;
    }
}