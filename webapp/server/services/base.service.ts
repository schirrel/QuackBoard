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
    async findById(id: ID) {
        return this.repository.findById(id);
    }
    async update(userId: string, data: Partial<T>) {
        const currentValue = await this.repository.findById(data._id! as ID);
        const item = currentValue as (T & { userId: string }) | undefined;
        if (!item || item.userId !== userId) {
            throw new AuthorizationError();
        }

        return this.repository.update(data._id! as ID, data);
    }
    async delete(userId: string, id: ID) {
        const data = await this.repository.findById(id);
        const item = data as (T & { userId: string }) | undefined;
        if (!item || item.userId !== userId) {
            throw new AuthorizationError();
        }
        return this.repository.delete(id);
    }
    async create(data: Partial<T>) {
        return this.repository.create(data);
    }
}