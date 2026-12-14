import { ProjectService } from '#server/services/project.service';

export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, "id");

    if (!id) {
        throw createError({ statusCode: 404, statusMessage: 'Projeto não encontrado'  })
    }
    const formData = await readMultipartFormData(event)
    if (!formData) {
        throw createError({ statusCode: 400, statusMessage: 'Nenhum arquivo enviado' })
    }
    return await ProjectService.uploadImage({ id, userId: event.context.user }, formData);
});
