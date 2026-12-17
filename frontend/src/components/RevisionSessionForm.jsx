import { useState } from 'react'

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem,
    Stack,
    Button
} from '@mui/material'

function RevisionSessionForm({
    session,
    modules,
    onSave,
    onClose
}) {
    const [formData, setFormData] = useState({
        title: session?.title ?? '',
        moduleId: session?.moduleId ?? '',
        date: session?.date ?? '',
        duration: session?.duration ?? ''
    })

    const [errors, setErrors] = useState({})

    function handleChange(event) {
        const { name, value } = event.target

        setFormData(previous => ({
            ...previous,
            [name]: value
        }))

        setErrors(previous => ({
            ...previous,
            [name]: ''
        }))
    }

    function validate() {
        const newErrors = {}

        if (!formData.title.trim()) {
            newErrors.title = 'Title is required.'
        }

        if (!modules.some(module =>
            module.id === formData.moduleId
        )) {
            newErrors.moduleId = 'Select a valid module.'
        }

        if (
            !formData.date ||
            Number.isNaN(Date.parse(formData.date))
        ) {
            newErrors.date = 'Select a valid date.'
        }

        const duration = Number(formData.duration)

        if (!Number.isInteger(duration) || duration <= 0) {
            newErrors.duration =
                'Enter a positive number of minutes.'
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    function handleSubmit(event) {
        event.preventDefault()

        if (!validate()) {
            return
        }

        onSave({
            ...formData,
            title: formData.title.trim(),
            duration: Number(formData.duration)
        })
    }

    return (
        <Dialog
            open
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            aria-labelledby="revision-session-form-title"
        >

            <form onSubmit={handleSubmit} noValidate>

                <DialogTitle id="revision-session-form-title">
                    {session
                        ? 'Edit revision session'
                        : 'Add revision session'}
                </DialogTitle>

                <DialogContent>

                    <Stack spacing={3} sx={{ pt: 1 }}>

                        <TextField
                            name="title"
                            label="Session title"
                            value={formData.title}
                            onChange={handleChange}
                            error={Boolean(errors.title)}
                            helperText={errors.title}
                            required
                            fullWidth
                            autoFocus
                        />

                        <TextField
                            select
                            name="moduleId"
                            label="Module"
                            value={formData.moduleId}
                            onChange={handleChange}
                            error={Boolean(errors.moduleId)}
                            helperText={errors.moduleId}
                            required
                            fullWidth
                        >
                            {modules.map(module => (
                                <MenuItem
                                    key={module.id}
                                    value={module.id}
                                >
                                    {module.name}
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            name="date"
                            label="Session date"
                            type="date"
                            value={formData.date}
                            onChange={handleChange}
                            error={Boolean(errors.date)}
                            helperText={errors.date}
                            slotProps={{
                                inputLabel: { shrink: true }
                            }}
                            required
                            fullWidth
                        />

                        <TextField
                            name="duration"
                            label="Duration (minutes)"
                            type="number"
                            value={formData.duration}
                            onChange={handleChange}
                            error={Boolean(errors.duration)}
                            helperText={errors.duration}
                            slotProps={{
                                htmlInput: {
                                    min: 1,
                                    step: 1
                                }
                            }}
                            required
                            fullWidth
                        />

                    </Stack>

                </DialogContent>

                <DialogActions>

                    <Button
                        type="button"
                        onClick={onClose}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        variant="contained"
                    >
                        {session
                            ? 'Save changes'
                            : 'Add revision session'}
                    </Button>

                </DialogActions>

            </form>

        </Dialog>
    )
}

export default RevisionSessionForm