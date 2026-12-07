import { isOverdue, isDueSoon } from './dateUtils'

export const defaultFilters = {
    moduleId: 'all',
    priority: 'all',
    status: 'all',
    deadline: 'all',
    sortBy: 'dateAsc'
}

const priorityOrder = {
    low: 1,
    medium: 2,
    high: 3
}

export function filterAssignments(assignments, filters) {
    return assignments.filter(assignment => {

        if (
            filters.moduleId !== 'all' &&
            assignment.moduleId !== filters.moduleId
        ) {
            return false
        }

        if (
            filters.priority !== 'all' &&
            assignment.priority !== filters.priority
        ) {
            return false
        }

        if (
            filters.status === 'completed' &&
            !assignment.completed
        ) {
            return false
        }

        if (
            filters.status === 'pending' &&
            assignment.completed
        ) {
            return false
        }

        if (
            filters.deadline === 'overdue' &&
            !isOverdue(assignment)
        ) {
            return false
        }

        if (
            filters.deadline === 'dueSoon' &&
            !isDueSoon(assignment)
        ) {
            return false
        }

        return true
    })
}

export function sortAssignments(assignments, sortBy) {
    return [...assignments].sort((a, b) => {

        switch (sortBy) {

            case 'dateAsc':
                return a.dueDate.localeCompare(b.dueDate)

            case 'dateDesc':
                return b.dueDate.localeCompare(a.dueDate)

            case 'titleAsc':
                return a.title.localeCompare(b.title)

            case 'titleDesc':
                return b.title.localeCompare(a.title)

            case 'priorityDesc':
                return priorityOrder[b.priority] -
                    priorityOrder[a.priority]

            case 'priorityAsc':
                return priorityOrder[a.priority] -
                    priorityOrder[b.priority]

            default:
                return 0
        }
    })
}