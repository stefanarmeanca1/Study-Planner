import { useState } from 'react'

import {
    Stack,
    Typography,
    Grid,
    Alert,
    Button,
    Snackbar,
    Divider
} from '@mui/material'

import AddIcon from '@mui/icons-material/Add'

import usePlanner from '../hooks/usePlanner'
import ModuleCard from '../components/ModuleCard'
import ModuleForm from '../components/ModuleForm'
import RevisionSessionCard from '../components/RevisionSessionCard'
import RevisionSessionForm from '../components/RevisionSessionForm'

function Modules() {
    const {
        modules,
        setModules,
        revisionSessions,
        setRevisionSessions
    } = usePlanner()

    const [formOpen, setFormOpen] = useState(false)
    const [revisionFormOpen, setRevisionFormOpen] = useState(false)
    const [message, setMessage] = useState('')

    function handleOpenForm() {
        setFormOpen(true)
    }

    function handleCloseForm() {
        setFormOpen(false)
    }

    function handleSave(formData) {
        const newModule = {
            id: crypto.randomUUID(),
            ...formData
        }

        setModules(previous => [
            ...previous,
            newModule
        ])

        setMessage('Module added successfully.')

        handleCloseForm()
    }

    function handleSaveRevisionSession(formData) {
        const newSession = {
            id: crypto.randomUUID(),
            ...formData,
            completed: false
        }

        setRevisionSessions(previous => [
            ...previous,
            newSession
        ])

        setMessage('Revision session added successfully.')

        setRevisionFormOpen(false)
    }

    function getModuleName(moduleId) {
        const module = modules.find(module => module.id === moduleId)

        return module?.name ?? 'Unknown module'
    }

    return (
        <Stack spacing={4}>

            <Typography variant="h4" component="h1">
                Modules
            </Typography>

            <Typography color="text.secondary">
                Manage your academic modules and revision sessions.
            </Typography>

            <Stack spacing={3}>

                <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={2}
                    sx={{
                        justifyContent: 'space-between',
                        alignItems: {
                            xs: 'stretch',
                            sm: 'center'
                        }
                    }}
                >

                    <Typography variant="h5" component="h2">
                        Academic modules
                    </Typography>

                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={handleOpenForm}
                    >
                        Add module
                    </Button>

                </Stack>

                {modules.length === 0 ? (
                    <Alert severity="info">
                        No modules available. Add a module to get started.
                    </Alert>
                ) : (
                    <Grid container spacing={3}>

                        {modules.map(module => (
                            <Grid
                                key={module.id}
                                size={{ xs: 12, sm: 6 }}
                            >
                                <ModuleCard module={module} />
                            </Grid>
                        ))}

                    </Grid>
                )}

            </Stack>

            <Divider />

            <Stack spacing={3}>

                <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={2}
                    sx={{
                        justifyContent: 'space-between',
                        alignItems: {
                            xs: 'stretch',
                            sm: 'center'
                        }
                    }}
                >

                    <Typography variant="h5" component="h2">
                        Revision sessions
                    </Typography>

                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => setRevisionFormOpen(true)}
                        disabled={modules.length === 0}
                    >
                        Add revision session
                    </Button>

                </Stack>

                {modules.length === 0 && (
                    <Alert severity="warning">
                        Create a module before adding a revision session.
                    </Alert>
                )}

                {revisionSessions.length === 0 ? (
                    <Alert severity="info">
                        No revision sessions available.
                    </Alert>
                ) : (
                    <Grid container spacing={3}>

                        {revisionSessions.map(session => (
                            <Grid
                                key={session.id}
                                size={{ xs: 12, sm: 6 }}
                            >
                                <RevisionSessionCard
                                    session={session}
                                    moduleName={getModuleName(session.moduleId)}
                                />
                            </Grid>
                        ))}

                    </Grid>
                )}

            </Stack>

            {formOpen && (
                <ModuleForm
                    modules={modules}
                    onSave={handleSave}
                    onClose={handleCloseForm}
                />
            )}

            {revisionFormOpen && (
                <RevisionSessionForm
                    modules={modules}
                    onSave={handleSaveRevisionSession}
                    onClose={() => setRevisionFormOpen(false)}
                />
            )}

            <Snackbar
                open={Boolean(message)}
                autoHideDuration={3000}
                onClose={() => setMessage('')}
            >
                <Alert
                    severity="success"
                    variant="filled"
                    onClose={() => setMessage('')}
                >
                    {message}
                </Alert>
            </Snackbar>

        </Stack>
    )
}

export default Modules