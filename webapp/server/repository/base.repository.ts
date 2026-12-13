/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Model } from "mongoose";

export class BaseRepository<ID, T> {
    readonly schema: Model<any>;
    constructor(_mongooseModel: Model<any>) {
        this.schema = _mongooseModel;
    }
    async findByUserId(id: ID) {
        return this.schema.find({ userId: id});
    }
    async findById(id: ID) {
        return this.schema.find({ _id: id});
    }
    async create(data: Partial<T>) {
        return new this.schema(data).save();
    }
    async delete(id: ID) {
        return this.schema.deleteOne({ _id: id});
    }
    async findByUserAndId(userId: string, id: ID) {
        return this.schema.find({ userId, _id: id});
    }
}