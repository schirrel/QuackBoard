const PROJECT_COMPARABLE_KEYS: (keyof Project)[] = ['userId',
    'name',
    'client',
    'startDate',
    'endDate']
export function projectEquals(oldValue: Partial<Project>, newValue: Partial<Project>): boolean {

    return PROJECT_COMPARABLE_KEYS.every((projectKey) => {
        return oldValue[projectKey] === newValue[projectKey]
    })
}

