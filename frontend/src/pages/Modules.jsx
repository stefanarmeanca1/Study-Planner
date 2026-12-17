import { useState } from 'react'

import {
    Stack,
    Typography,
    Grid,
    Alert,
    Button,
    Snackbar,
    Divider,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions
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
        assignments,
        revisionSessions,
        setRevisionSessions
    } = usePlanner()

    const [formOpen, setFormOpen] = useState(false)
    const [revisionFormOpen, setRevisionFormOpen] = useState(false)

    const [editingModule, setEditingModule] = useState(null)
    const [deletingModule, setDeletingModule] = useState(null)

    const [editingSession, setEditingSession] = useState(null)
    const [deletingSession, setDeletingSession] = useState(null)

    const [message, setMessage] = useState('')
    const [severity, setSeverity] = useState('success')

    function showMessage(text, type = 'success') {
        setMessage(text)
        setSeverity(type)
    }

    function handleOpenForm() {
        setEditingModule(null)
        setFormOpen(true)
    }

    function handleCloseForm() {
        setFormOpen(false)
        setEditingModule(null)
    }

    function handleEdit(module) {
        setEditingModule(module)
        setFormOpen(true)
    }

    function handleSave(formData) {
        if (editingModule) {

            setModules(previous =>
                previous.map(module =>
                    module.id === editingModule.id
                        ? { ...module, ...formData }
                        : module
                )
            )

            showMessage('Module updated successfully.')

        } else {

            const newModule = {
                id: crypto.randomUUID(),
                ...formData
            }

            setModules(previous => [
                ...previous,
                newModule
            ])

            showMessage('Module added successfully.')
        }

        handleCloseForm()
    }

    function hasAssociatedData(moduleId) {
        return assignments.some(assignment =>
            assignment.moduleId === moduleId
        ) || revisionSessions.some(session =>
            session.moduleId === moduleId
        )
    }

    function handleDelete(module) {
        if (hasAssociatedData(module.id)) {
            showMessage(
                'Cannot delete a module with associated assignments or revision sessions.',
                'error'
            )

            return
        }

        setDeletingModule(module)
    }

    function handleConfirmDelete() {
        if (!deletingModule) {
            return
        }

        if (hasAssociatedData(deletingModule.id)) {
            showMessage(
                'Cannot delete a module with associated data.',
                'error'
            )

            setDeletingModule(null)
            return
        }

        setModules(previous =>
            previous.filter(module =>
                module.id !== deletingModule.id
            )
        )

        setDeletingModule(null)

        showMessage('Module deleted successfully.')
    }

    function handleOpenRevisionForm() {
        setEditingSession(null)
        setRevisionFormOpen(true)
    }

    function handleCloseRevisionForm() {
        setRevisionFormOpen(false)
        setEditingSession(null)
    }

    function handleEditRevisionSession(session) {
        setEditingSession(session)
        setRevisionFormOpen(true)
    }

    function handleSaveRevisionSession(formData) {
        if (editingSession) {

            setRevisionSessions(previous =>
                previous.map(session =>
                    session.id === editingSession.id
                        ? { ...session, ...formData }
                        : session
                )
            )

            showMessage(
                'Revision session updated successfully.'
            )

        } else {

            const newSession = {
                id: crypto.randomUUID(),
                ...formData,
                completed: false
            }

            setRevisionSessions(previous => [
                ...previous,
                newSession
            ])

            showMessage(
                'Revision session added successfully.'
            )
        }

        handleCloseRevisionForm()
    }

    function handleDeleteRevisionSession(session) {
        setDeletingSession(session)
    }

    function handleConfirmDeleteRevisionSession() {
        if (!deletingSession) {
            return
        }

        setRevisionSessions(previous =>
            previous.filter(session =>
                session.id !== deletingSession.id
            )
        )

        setDeletingSession(null)

        showMessage(
            'Revision session deleted successfully.'
        )
    }

    function handleToggleRevisionComplete(sessionId) {
        setRevisionSessions(previous =>
            previous.map(session =>
                session.id === sessionId
                    ? {
                        ...session,
                        completed: !session.completed
                    }
                    : session
            )
        )
    }

    function getModuleName(moduleId) {
        const module = modules.find(module =>
            module.id === moduleId
        )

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

                                <ModuleCard
                                    module={module}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                />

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
                        onClick={handleOpenRevisionForm}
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
                                    moduleName={
                                        getModuleName(session.moduleId)
                                    }
                                    onEdit={handleEditRevisionSession}
                                    onDelete={handleDeleteRevisionSession}
                                    onToggleComplete={
                                        handleToggleRevisionComplete
                                    }
                                />

                            </Grid>

                        ))}

                    </Grid>

                )}

            </Stack>

            {formOpen && (

                <ModuleForm
                    module={editingModule}
                    modules={modules}
                    onSave={handleSave}
                    onClose={handleCloseForm}
                />

            )}

            {revisionFormOpen && (

                <RevisionSessionForm
                    session={editingSession}
                    modules={modules}
                    onSave={handleSaveRevisionSession}
                    onClose={handleCloseRevisionForm}
                />

            )}

            <Dialog
                open={Boolean(deletingModule)}
                onClose={() => setDeletingModule(null)}
                aria-labelledby="delete-module-title"
                aria-describedby="delete-module-description"
            >

                <DialogTitle id="delete-module-title">
                    Delete module
                </DialogTitle>

                <DialogContent>

                    <DialogContentText id="delete-module-description">
                        Are you sure you want to delete{' '}
                        {deletingModule?.name}?
                        This action cannot be undone.
                    </DialogContentText>

                </DialogContent>

                <DialogActions>

                    <Button
                        onClick={() => setDeletingModule(null)}
                    >
                        Cancel
                    </Button>

                    <Button
                        color="error"
                        variant="contained"
                        onClick={handleConfirmDelete}
                    >
                        Delete
                    </Button>

                </DialogActions>

            </Dialog>

            <Dialog
                open={Boolean(deletingSession)}
                onClose={() => setDeletingSession(null)}
                aria-labelledby="delete-session-title"
                aria-describedby="delete-session-description"
            >

                <DialogTitle id="delete-session-title">
                    Delete revision session
                </DialogTitle>

                <DialogContent>

                    <DialogContentText id="delete-session-description">
                        Are you sure you want to delete{' '}
                        {deletingSession?.title}?
                        This action cannot be undone.
                    </DialogContentText>

                </DialogContent>

                <DialogActions>

                    <Button
                        onClick={() => setDeletingSession(null)}
                    >
                        Cancel
                    </Button>

                    <Button
                        color="error"
                        variant="contained"
                        onClick={handleConfirmDeleteRevisionSession}
                    >
                        Delete
                    </Button>

                </DialogActions>

            </Dialog>

            <Snackbar
                open={Boolean(message)}
                autoHideDuration={4000}
                onClose={() => setMessage('')}
            >

                <Alert
                    severity={severity}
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