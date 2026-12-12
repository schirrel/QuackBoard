
const SORT_TYPES =  {
    'asc': 1,
    'desc': -1
} as const

const SORT_FIELDS = {
  'name': 'projectData.name',
  'startDate': 'projectData.startDate',
  'endDate': 'projectData.endDate'
}

export const SortUtils = {
    parseSortString(sortBy: string): SortBy {
    const sortParts = sortBy.split(":");
    const sortField = SORT_FIELDS[sortParts[0] as keyof typeof SORT_FIELDS] ?? 'projectData.name';
    const sortOrder = SORT_TYPES[sortParts[1] as keyof typeof SORT_TYPES] ?? 1;
    const sortObject: SortBy = {}

    sortObject[sortField] = sortOrder;
    const finalSort: SortBy = Object.keys(sortObject).length > 0
      ? sortObject
      : { 'projectData.name': 1 }

      return finalSort
    }
}