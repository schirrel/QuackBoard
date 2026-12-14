// O código server depende dos auto-imports do Nitro (h3, shared/utils, shared/types).
// Fora do runtime do Nitro eles não existem, então expomos os mesmos símbolos
// como globais antes de importar handlers/services/repositories.
import { createError, defineEventHandler, getQuery, getRouterParam } from 'h3'
import { AuthorizationError } from '../../shared/types/errors'
import { fireAndForget } from '../../shared/utils/index'

Object.assign(globalThis, {
  createError,
  defineEventHandler,
  getQuery,
  getRouterParam,
  AuthorizationError,
  fireAndForget,
})