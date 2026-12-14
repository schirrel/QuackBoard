import { SearchHistoryService } from '~~/server/services/search-history.service'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({ statusCode: 404, statusMessage: 'Historico de pesquisa não encontrado' })
  }
  try {
    return await SearchHistoryService.delete(event.context.user, id)
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return createError({ statusCode: 403, statusMessage: error.message })
    }

    return createError({ status: 404, message: 'Historico de pesquisa não encontrado' })
  }
})
