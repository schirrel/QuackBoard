import { SearchHistoryService } from '~~/server/services/search-history.service'

export default defineEventHandler(async (event) => {
  try {
    return await SearchHistoryService.findByUserId(event.context.user)
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return createError({ statusCode: 403, statusMessage: error.message })
    }

    return createError({ status: 404, message: 'Historico de pesquisa não encontrado' })
  }
})
