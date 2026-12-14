import type { BaseRepository } from "#server/repository/base.repository";
import { AuthorizationError } from '#shared/types/errors'
export class BaseService<ID, T extends BaseModel> {
    readonly repository: BaseRepository<ID, T>;
    constructor(_repository: BaseRepository<ID, T>) {
        this.repository = _repository;
    }
    async findByUserId(userId: ID) {
        return this.repository.findByUserId(userId);
    }
    async findById(userId: string, id: ID) {
        await this.checkPermission(userId, id)
        return this.repository.findById(id);
    }
    async findByUserAndId(userId: string, id: ID) {
        return this.repository.findByUserAndId(userId, id);
    }
    async checkPermission(userId: string, id: ID) {
        const exists = await this.repository.findByUserAndId(userId, id);
        if (!exists) {
            throw new AuthorizationError();
        }
    }
    async update(userId: string, data: Partial<T>) {
        await this.checkPermission(userId, data._id! as ID)

        data.userId = userId; // avoid replacing
        return this.repository.update(data._id! as ID, data);
    }
    async delete(userId: string, id: ID) {
        await this.checkPermission(userId, id)

        return this.repository.delete(id);
    }
    async create(data: Partial<T>) {
        return this.repository.create(data);
    }
}