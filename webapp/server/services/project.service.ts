import type { ModelId, MultiPartData, Project, ProjectListParams } from '#shared/types';
import { ProjectRepository } from '#server/repository/project.repository';
import { removeFile, uploadFile } from "#server/services/storage.service";
import { BaseService } from './base.service';

class _ProjectService extends BaseService<ModelId, Project> {
    constructor() {
        super(ProjectRepository)
    }
    async list(params: ProjectListParams) {
        return ProjectRepository.list(params);
    }
    async deleteOldImage(userId:string, id: ModelId) {
        const project = await this.findById(userId, id);
        if(project?.image) {
            await removeFile(project.image as unknown as string)
        }
    }
    async update(userId: string, data: Partial<Project>) {
        if (!data.image) {
            fireAndForget(this.removeImage(userId, data._id!));
        }
        return super.update(userId, data);
    }
    async delete(userId: string, id: ModelId) {
        fireAndForget(this.deleteOldImage(userId, id));
        const result = await super.delete(userId, id);
        return result;
    }
    async removeImage(userId: string, id: ModelId) { 
        await super.checkPermission(userId, id);
        fireAndForget(this.deleteOldImage(userId, id));
        return ProjectRepository.removeImage(id);
    }
    async setImage(id: ModelId, imagerUrl?: string) { 
        return ProjectRepository.setImage(id, imagerUrl);
    }
    async uploadImage({ id, userId }: { id: string, userId: string}, formData:  MultiPartData[]) {

        const imagePart = formData?.find((item) => item.type?.includes('image'));
        if (!imagePart || !imagePart.data) {
            throw createError({ statusCode: 400, statusMessage: 'Nenhum arquivo de imagem enviado' })
        }

         fireAndForget(this.deleteOldImage(userId, id));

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

export const ProjectService = new _ProjectService();
