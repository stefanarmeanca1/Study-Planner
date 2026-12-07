import { Box, Container }             from '@mui/material'
import { Routes, Route }         from 'react-router'

import Header   from './components/Header.jsx'
import Sidebar from './components/Sidebar.jsx'

import Dashboard   from './pages/Dashboard.jsx'
import Modules     from './pages/Modules.jsx'
import Assignments from './pages/Assignments.jsx'
import Settings    from './pages/Settings.jsx'
import NotFound    from './pages/NotFound.jsx'

function App() {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column'
            }}
        >

            <Header />

            <Box sx={{ display: 'flex', flexGrow: 1 }}>

                <Sidebar />

                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        minWidth: 0
                    }}
                >

                    <Container maxWidth="lg" sx={{ py: 4 }}>

                        <Routes>

                            <Route path="/"            element={<Dashboard />} />
                            <Route path="/modules"     element={<Modules />} />
                            <Route path="/assignments" element={<Assignments />} />
                            <Route path="/settings"    element={<Settings />} />
                            <Route path="*"            element={<NotFound />} />

                        </Routes>

                    </Container>

                </Box>

            </Box>

        </Box>
    )
}

export default App