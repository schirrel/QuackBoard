export default defineEventHandler((event) => {
  if (!event.path.startsWith('/api/')) return // libera SSR de páginas, assets etc.

  const token = getCookie(event, 'session')
  if (!token) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }

  event.context.user = token
})
