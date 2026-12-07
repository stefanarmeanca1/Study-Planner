import { useState } from 'react'

import {
    Stack,
    Typography,
    Grid,
    Alert,
    Button,
    Snackbar
} from '@mui/material'

import AddIcon from '@mui/icons-material/Add'

import usePlanner from '../hooks/usePlanner'
import ModuleCard from '../components/ModuleCard'
import ModuleForm from '../components/ModuleForm'

function Modules() {
    const { modules, setModules } = usePlanner()

    const [formOpen, setFormOpen] = useState(false)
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

    return (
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

                <Typography variant="h4" component="h1">
                    Modules
                </Typography>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleOpenForm}
                >
                    Add module
                </Button>

            </Stack>

            <Typography color="text.secondary">
                View and manage your academic modules.
            </Typography>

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

            {formOpen && (
                <ModuleForm
                    modules={modules}
                    onSave={handleSave}
                    onClose={handleCloseForm}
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