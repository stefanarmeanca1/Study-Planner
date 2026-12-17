import { useState } from 'react'

import {
    Stack,
    Typography,
    Card,
    CardContent,
    Button,
    Alert,
    Divider,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Snackbar,
    Switch,
    FormControlLabel
} from '@mui/material'

import StorageIcon from '@mui/icons-material/Storage'
import DownloadIcon from '@mui/icons-material/Download'
import DeleteForeverIcon from '@mui/icons-material/DeleteForever'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'

import usePlanner from '../hooks/usePlanner'

import sampleModules from '../data/modules.json'
import sampleAssignments from '../data/assignments.json'
import sampleRevisionSessions from '../data/revisionSessions.json'

function Settings() {
    const {
        modules,
        setModules,
        assignments,
        setAssignments,
        revisionSessions,
        setRevisionSessions,
        themeMode,
        setThemeMode
    } = usePlanner()

    const [confirmation, setConfirmation] = useState(null)
    const [message, setMessage] = useState('')

    function handleLoadSampleData() {
        setModules(sampleModules)
        setAssignments(sampleAssignments)
        setRevisionSessions(sampleRevisionSessions)

        setMessage('Sample data loaded successfully.')
    }

    function handleResetData() {
        setModules([])
        setAssignments([])
        setRevisionSessions([])

        setMessage('Application data reset successfully.')
    }

    function handleConfirm() {
        const action = confirmation

        setConfirmation(null)

        if (action === 'load') {
            handleLoadSampleData()
        } else if (action === 'reset') {
            handleResetData()
        }
    }

    const hasData =
        modules.length > 0 ||
        assignments.length > 0 ||
        revisionSessions.length > 0

    return (
        <Stack spacing={4}>

            <Stack spacing={1}>

                <Typography variant="h4" component="h1">
                    Settings
                </Typography>

                <Typography color="text.secondary">
                    Manage application data and preferences.
                </Typography>

            </Stack>

            <Card variant="outlined">

                <CardContent>

                    <Stack spacing={3}>

                        <Stack
                            direction="row"
                            spacing={2}
                            sx={{ alignItems: 'center' }}
                        >

                            {themeMode === 'dark' ? (
                                <DarkModeIcon color="primary" />
                            ) : (
                                <LightModeIcon color="primary" />
                            )}

                            <Typography variant="h6" component="h2">
                                Appearance
                            </Typography>

                        </Stack>

                        <Typography color="text.secondary">
                            Customize the appearance of the application.
                        </Typography>

                        <FormControlLabel
                            control={
                                <Switch
                                    checked={themeMode === 'dark'}
                                    onChange={event =>
                                        setThemeMode(
                                            event.target.checked
                                                ? 'dark'
                                                : 'light'
                                        )
                                    }
                                />
                            }
                            label="Dark mode"
                        />

                    </Stack>

                </CardContent>

            </Card>

            <Card variant="outlined">

                <CardContent>

                    <Stack spacing={3}>

                        <Stack
                            direction="row"
                            spacing={2}
                            sx={{ alignItems: 'center' }}
                        >

                            <StorageIcon color="primary" />

                            <Typography variant="h6" component="h2">
                                Local storage
                            </Typography>

                        </Stack>

                        <Alert severity="info">
                            Your data is stored locally in your browser.
                            No account or internet connection is required
                            for data storage.
                        </Alert>

                        <Divider />

                        <Typography>
                            Academic modules: {modules.length}
                        </Typography>

                        <Typography>
                            Assignments: {assignments.length}
                        </Typography>

                        <Typography>
                            Revision sessions: {revisionSessions.length}
                        </Typography>

                    </Stack>

                </CardContent>

            </Card>

            <Card variant="outlined">

                <CardContent>

                    <Stack spacing={3}>

                        <Stack
                            direction="row"
                            spacing={2}
                            sx={{ alignItems: 'center' }}
                        >

                            <DownloadIcon color="primary" />

                            <Typography variant="h6" component="h2">
                                Sample data
                            </Typography>

                        </Stack>

                        <Typography color="text.secondary">
                            Load predefined academic modules,
                            assignments and revision sessions
                            to explore the application.
                        </Typography>

                        {hasData && (
                            <Alert severity="warning">
                                Loading sample data will replace
                                your existing application data.
                            </Alert>
                        )}

                        <Button
                            variant="contained"
                            startIcon={<DownloadIcon />}
                            onClick={() => setConfirmation('load')}
                            sx={{ alignSelf: { sm: 'flex-start' } }}
                        >
                            Load sample data
                        </Button>

                    </Stack>

                </CardContent>

            </Card>

            <Card variant="outlined">

                <CardContent>

                    <Stack spacing={3}>

                        <Stack
                            direction="row"
                            spacing={2}
                            sx={{ alignItems: 'center' }}
                        >

                            <DeleteForeverIcon color="error" />

                            <Typography variant="h6" component="h2">
                                Reset application data
                            </Typography>

                        </Stack>

                        <Typography color="text.secondary">
                            Remove all academic modules, assignments
                            and revision sessions from the application.
                        </Typography>

                        <Alert severity="warning">
                            This action cannot be undone.
                        </Alert>

                        <Button
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteForeverIcon />}
                            onClick={() => setConfirmation('reset')}
                            disabled={!hasData}
                            sx={{ alignSelf: { sm: 'flex-start' } }}
                        >
                            Reset application data
                        </Button>

                    </Stack>

                </CardContent>

            </Card>

            <Dialog
                open={Boolean(confirmation)}
                onClose={() => setConfirmation(null)}
                aria-labelledby="confirmation-title"
                aria-describedby="confirmation-description"
            >

                <DialogTitle id="confirmation-title">
                    {confirmation === 'load'
                        ? 'Load sample data'
                        : 'Reset application data'}
                </DialogTitle>

                <DialogContent>

                    <DialogContentText id="confirmation-description">

                        {confirmation === 'load'
                            ? 'Loading sample data will replace all existing application data. Do you want to continue?'
                            : 'Are you sure you want to delete all application data? This action cannot be undone.'}

                    </DialogContentText>

                </DialogContent>

                <DialogActions>

                    <Button
                        type="button"
                        onClick={() => setConfirmation(null)}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="button"
                        variant="contained"
                        color={
                            confirmation === 'reset'
                                ? 'error'
                                : 'primary'
                        }
                        onClick={handleConfirm}
                    >
                        {confirmation === 'load'
                            ? 'Load sample data'
                            : 'Reset data'}
                    </Button>

                </DialogActions>

            </Dialog>

            <Snackbar
                open={Boolean(message)}
                autoHideDuration={4000}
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

export default Settings