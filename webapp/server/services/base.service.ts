import type { BaseRepository } from "../repository/base.repository";

export class BaseService<ID, T> {
    readonly repository: BaseRepository<ID, T>;
    constructor(_repository: BaseRepository<ID, T>) {
        this.repository = _repository;
    }
    async findByUserId(userId: string) {
        return this.repository.findByUserId(userId);
    }
    async delete(userId: string, id: ID) {
        const data = await this.repository.findById(id);
        const item = data[0] as (T & { userId: string }) | undefined;
        if (!item || item.userId !== userId) {
            throw new Error("Você não tem permissão para excluir esse item");
        }
        return this.repository.delete(id);
    }
    async create(data: Partial<T>) {
        return this.repository.create(data);
    }
}