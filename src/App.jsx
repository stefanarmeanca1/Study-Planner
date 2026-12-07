import { Container }             from '@mui/material'
import { Routes, Route }         from 'react-router'

import Dashboard   from './pages/Dashboard.jsx'
import Modules     from './pages/Modules.jsx'
import Assignments from './pages/Assignments.jsx'
import Settings    from './pages/Settings.jsx'
import NotFound    from './pages/NotFound.jsx'


function App() {
    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>

            <Routes>

                <Route path="/"            element={ <Dashboard /> } />
                <Route path="/modules"     element={ <Modules /> } />
                <Route path="/assignments" element={ <Assignments /> } />
                <Route path="/settings"    element={ <Settings /> } />
                <Route path="*"           element={ <NotFound /> } />

            </Routes>

        </Container>
    )
}

export default App