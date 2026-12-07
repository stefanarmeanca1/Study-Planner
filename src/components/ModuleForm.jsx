import { useState } from 'react'

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Stack,
    Button
} from '@mui/material'

function ModuleForm({ module, modules, onSave, onClose }) {
    const [formData, setFormData] = useState({
        name: module?.name ?? '',
        code: module?.code ?? '',
        description: module?.description ?? ''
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

        if (!formData.name.trim()) {
            newErrors.name = 'Module name is required.'
        }

        if (!formData.code.trim()) {
            newErrors.code = 'Module code is required.'
        } else if (modules.some(item =>
            item.id !== module?.id &&
            item.code.toUpperCase() ===
            formData.code.trim().toUpperCase()
        )) {
            newErrors.code = 'Module code already exists.'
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
            name: formData.name.trim(),
            code: formData.code.trim().toUpperCase(),
            description: formData.description.trim()
        })
    }

    return (
        <Dialog
            open
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            aria-labelledby="module-form-title"
        >
            <form onSubmit={handleSubmit} noValidate>

                <DialogTitle id="module-form-title">
                    {module ? 'Edit module' : 'Add module'}
                </DialogTitle>

                <DialogContent>

                    <Stack spacing={3} sx={{ pt: 1 }}>

                        <TextField
                            name="name"
                            label="Module name"
                            value={formData.name}
                            onChange={handleChange}
                            error={Boolean(errors.name)}
                            helperText={errors.name}
                            required
                            fullWidth
                            autoFocus
                        />

                        <TextField
                            name="code"
                            label="Module code"
                            value={formData.code}
                            onChange={handleChange}
                            error={Boolean(errors.code)}
                            helperText={errors.code}
                            required
                            fullWidth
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

                    </Stack>

                </DialogContent>

                <DialogActions>

                    <Button type="button" onClick={onClose}>
                        Cancel
                    </Button>

                    <Button type="submit" variant="contained">
                        {module ? 'Save changes' : 'Add module'}
                    </Button>

                </DialogActions>

            </form>

        </Dialog>
    )
}

export default ModuleForm