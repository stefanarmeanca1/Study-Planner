import PlannerContext from './PlannerContext'
import useLocalStorage from '../hooks/useLocalStorage'

function PlannerProvider({ children }) {
    const [modules, setModules] = useLocalStorage(
        'study-planner-modules',
        []
    )

    const [assignments, setAssignments] = useLocalStorage(
        'study-planner-assignments',
        []
    )

    const [revisionSessions, setRevisionSessions] = useLocalStorage(
        'study-planner-revision-sessions',
        []
    )

    const [themeMode, setThemeMode] = useLocalStorage(
        'study-planner-theme',
        'light'
    )

    const value = {
        modules,
        setModules,
        assignments,
        setAssignments,
        revisionSessions,
        setRevisionSessions,
        themeMode,
        setThemeMode
    }

    return (
        <PlannerContext.Provider value={value}>
            {children}
        </PlannerContext.Provider>
    )
}

export default PlannerProvider