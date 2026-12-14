export class AuthorizationError extends Error {
  constructor() {
    super("Você não tem permissão para editar esse item");
  }
}