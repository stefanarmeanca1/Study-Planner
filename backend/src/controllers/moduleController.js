export function getModules(req, res) {
    const modules = [
        {
            id: 'module-1',
            name: 'Web Development',
            code: 'WEB',
            description: 'Frontend and backend development'
        },
        {
            id: 'module-2',
            name: 'Database Systems',
            code: 'DB',
            description: 'Relational databases and SQL'
        }
    ]

    res.status(200).json({
        data: modules
    })
}