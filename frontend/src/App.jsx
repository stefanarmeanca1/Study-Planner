import { useState } from 'react'
import { Box, Container, Drawer } from '@mui/material'
import { Routes, Route } from 'react-router'

import Header   from './components/Header.jsx'
import Sidebar  from './components/Sidebar.jsx'

import Dashboard   from './pages/Dashboard.jsx'
import Modules     from './pages/Modules.jsx'
import Assignments from './pages/Assignments.jsx'
import Settings    from './pages/Settings.jsx'
import NotFound    from './pages/NotFound.jsx'

function App() {
    const [menuOpen, setMenuOpen] = useState(false)

    function handleOpenMenu() {
        setMenuOpen(true)
    }

    function handleCloseMenu() {
        setMenuOpen(false)
    }

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column'
            }}
        >

            <Header onMenuClick={handleOpenMenu} />

            <Box sx={{ display: 'flex', flexGrow: 1 }}>

                <Box
                    sx={{
                        display: { xs: 'none', md: 'block'},
                        flexShrink: 0
                    }}>
                        <Sidebar />
                </Box>

                <Drawer
                anchor="left"
                open={menuOpen}
                onClose={handleCloseMenu}
                sx={{
                    display: { xs: 'block', md: 'none' }
                }}>
                    <Sidebar onNavigate={handleCloseMenu} />
                </Drawer>

                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        minWidth: 0
                    }}
                >

                    <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>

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