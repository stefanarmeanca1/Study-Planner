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

function AssignmentForm({
    assignment,
    modules,
    onSave,
    onClose
}) {
    const [formData, setFormData] = useState({
        title: assignment?.title ?? '',
        description: assignment?.description ?? '',
        moduleId: assignment?.moduleId ?? '',
        dueDate: assignment?.dueDate ?? '',
        priority: assignment?.priority ?? 'medium'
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

        if (!modules.some(module => module.id === formData.moduleId)) {
            newErrors.moduleId = 'Select a valid module.'
        }

        if (!formData.dueDate) {
            newErrors.dueDate = 'Due date is required.'
        }

        if (!['low', 'medium', 'high'].includes(formData.priority)) {
            newErrors.priority = 'Select a valid priority.'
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
            description: formData.description.trim()
        })
    }

    return (
        <Dialog
            open
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            aria-labelledby="assignment-form-title"
        >
            <form onSubmit={handleSubmit} noValidate>

                <DialogTitle id="assignment-form-title">
                    {assignment ? 'Edit assignment' : 'Add assignment'}
                </DialogTitle>

                <DialogContent>
                    <Stack spacing={3} sx={{ pt: 1 }}>

                        <TextField
                            name="title"
                            label="Title"
                            value={formData.title}
                            onChange={handleChange}
                            error={Boolean(errors.title)}
                            helperText={errors.title}
                            required
                            fullWidth
                            autoFocus
                        />

                        <TextField
                            name="description"
                            label="Description"
                            value={formData.description}
                            onChange={handleChange}
                            multiline
                            rows={3}
                            fullWidth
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
                            name="dueDate"
                            label="Due date"
                            type="date"
                            value={formData.dueDate}
                            onChange={handleChange}
                            error={Boolean(errors.dueDate)}
                            helperText={errors.dueDate}
                            slotProps={{
                                inputLabel: { shrink: true }
                            }}
                            required
                            fullWidth
                        />

                        <TextField
                            select
                            name="priority"
                            label="Priority"
                            value={formData.priority}
                            onChange={handleChange}
                            error={Boolean(errors.priority)}
                            helperText={errors.priority}
                            fullWidth
                        >
                            <MenuItem value="low">Low</MenuItem>
                            <MenuItem value="medium">Medium</MenuItem>
                            <MenuItem value="high">High</MenuItem>
                        </TextField>

                    </Stack>
                </DialogContent>

                <DialogActions>
                    <Button onClick={onClose}>
                        Cancel
                    </Button>

                    <Button type="submit" variant="contained">
                        {assignment ? 'Save changes' : 'Add assignment'}
                    </Button>
                </DialogActions>

            </form>
        </Dialog>
    )
}

export default AssignmentForm