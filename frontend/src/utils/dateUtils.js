export function getToday() {
    const date = new Date()

    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
}

export function isOverdue(assignment) {
    return !assignment.completed &&
        assignment.dueDate < getToday()
}

export function isDueSoon(assignment) {
    if (assignment.completed || isOverdue(assignment)) {
        return false
    }

    const deadline = new Date(`${assignment.dueDate}T00:00:00`)
    const limit = new Date(`${getToday()}T00:00:00`)

    limit.setDate(limit.getDate() + 7)

    return deadline <= limit
}