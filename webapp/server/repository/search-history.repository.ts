import type { SearchHistory} from '../models/search-history.schema';
import { BaseRepository } from './base.repository';

export class _SearchHistoryRepository extends BaseRepository<string, SearchHistory> {
    async findByUserId(id: string) {
        return this.schema.find({ userId: id}).limit(5).sort('-updatedAt')
    }
}

export const SearchHistoryRepository = new _SearchHistoryRepository(SearchHistorySchemaModel);