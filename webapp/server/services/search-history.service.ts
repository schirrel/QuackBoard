import { SearchHistoryRepository } from "#server/repository/search-history.repository";
import { BaseService } from "./base.service";
import type { SearchHistory } from '#shared/types';

class _SearchHistoryService extends BaseService<string, SearchHistory> {
    constructor() {
        super(SearchHistoryRepository);
    }
}

export const SearchHistoryService = new _SearchHistoryService();
