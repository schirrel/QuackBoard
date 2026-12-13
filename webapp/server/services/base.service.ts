import type { BaseRepository } from "../repository/base.repository";

export class BaseService<ID, T> {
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
    async delete(userId: string, id: ID) {
        const data = await this.repository.findById(id);
        const item = data as (T & { userId: string }) | undefined;
        if (!item || item.userId !== userId) {
            throw new Error("Você não tem permissão para excluir esse item");
        }
        return this.repository.delete(id);
    }
    async create(data: Partial<T>) {
        return this.repository.create(data);
    }
}