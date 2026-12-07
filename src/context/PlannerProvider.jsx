import PlannerContext  from './PlannerContext'
import useLocalStorage from '../hooks/useLocalStorage'

import initialModules from '../data/modules.json'
import initialAssignments from '../data/assignments'
import initialRevisionSessions from '../data/revisionSessions.json'

function PlannerProvider({ children }) {
    const [modules, setModules] = useLocalStorage(
        'study-planner-modules', initialModules
    )

    const [assignments, setAssignments] = useLocalStorage(
        'study-planner-assignments', initialAssignments
    )

    const [revisionSessions, setRevissionSessions] = useLocalStorage(
        'study-planner-revission-sessions',initialRevisionSessions
    )

    const value = {
        modules,
        setModules,
        assignments,
        setAssignments,
        revisionSessions,
        setRevissionSessions
    }

    return(
        <PlannerContext.Provider value={value}>
            {children}
        </PlannerContext.Provider>
    )
}

export default PlannerProvider