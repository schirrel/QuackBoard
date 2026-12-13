/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Model } from "mongoose";
import type { BaseModel } from "~~/shared/types";

export class BaseRepository<ID, T extends BaseModel> {
    readonly schema: Model<any>;
    constructor(_mongooseModel: Model<any>) {
        this.schema = _mongooseModel;
    }
    async findByUserId(id: ID, _sort?: Record<string, 1 | -1>) {
            console.log("BaseRepository.findByUserId")

        return this.schema.find({ userId: id}).sort(_sort);
    }
    async findById(id: ID) {
        return this.schema.findById(id);
    }
    async create(data: Partial<T>) {
        return new this.schema(data).save();
    }
    async update(id: ID, data: Partial<T>) {
        delete data._id;
        try {
        return await ProjectSchema.updateOne(
            { _id: id },
            { $set: { ...data } }
        )
        } catch (error) {
        return error;
        }
    }
    async delete(id: ID) {
        return this.schema.deleteOne({ _id: id});
    }
    async findByUserAndId(userId: string, id: ID) {
        return this.schema.find({ userId, _id: id});
    }
}