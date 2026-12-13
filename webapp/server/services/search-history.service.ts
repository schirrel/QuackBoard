import { SearchHistoryRepository } from "../repository/search-history.repository";
import { BaseService } from "./base.service";

class _SearchHistoryService extends BaseService<string, SearchHistory> {
    constructor() {
        super(SearchHistoryRepository);
    }
}

export const SearchHistoryService = new _SearchHistoryService();
