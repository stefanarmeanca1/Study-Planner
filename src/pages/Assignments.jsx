import { useState } from 'react'

import {
    Stack,
    Typography,
    Button,
    Grid,
    Alert,
    Snackbar,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions
} from '@mui/material'

import AddIcon from '@mui/icons-material/Add'

import usePlanner from '../hooks/usePlanner'
import AssignmentCard from '../components/AssignmentCard'
import AssignmentForm from '../components/AssignmentForm'

function Assignments() {
    const {
        assignments,
        setAssignments,
        modules
    } = usePlanner()

    const [formOpen, setFormOpen] = useState(false)
    const [editingAssignment, setEditingAssignment] = useState(null)
    const [deletingAssignment, setDeletingAssignment] = useState(null)
    const [message, setMessage] = useState('')

    function handleAdd() {
        setEditingAssignment(null)
        setFormOpen(true)
    }

    function handleEdit(assignment) {
        setEditingAssignment(assignment)
        setFormOpen(true)
    }

    function handleCloseForm() {
        setFormOpen(false)
        setEditingAssignment(null)
    }

    function handleSave(formData) {
        if (editingAssignment) {
            setAssignments(previous =>
                previous.map(assignment =>
                    assignment.id === editingAssignment.id
                        ? { ...assignment, ...formData }
                        : assignment
                )
            )

            setMessage('Assignment updated successfully.')
        }

        else {
            const newAssignment = {
                id: crypto.randomUUID(),
                ...formData,
                completed: false
            }

            setAssignments(previous => [
                ...previous,
                newAssignment
            ])

            setMessage('Assignment added successfully.')
        }

        handleCloseForm()
    }

    function handleDelete(assignment) {
        setDeletingAssignment(assignment)
    }

    function handleConfirmDelete() {
        if (!deletingAssignment) {
            return
        }

        setAssignments(previous =>
            previous.filter(assignment =>
                assignment.id !== deletingAssignment.id
            )
        )

        setDeletingAssignment(null)
        setMessage('Assignment deleted successfully.')
    }

    function handleToggleComplete(id) {
        setAssignments(previous =>
            previous.map(assignment =>
                assignment.id === id
                    ? {
                        ...assignment,
                        completed: !assignment.completed
                    }
                    : assignment
            )
        )
    }

    function getModuleName(moduleId) {
        const module = modules.find(module => module.id === moduleId)

        return module?.name ?? 'Unknown module'
    }

    return (
        <Stack spacing={3}>

            <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{
                    justifyContent: 'space-between',
                    alignItems: { xs: 'stretch', sm: 'center' }
                }}
            >
                <Typography variant="h4" component="h1">
                    Assignments
                </Typography>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAdd}
                    disabled={modules.length === 0}
                >
                    Add assignment
                </Button>
            </Stack>

            <Typography color="text.secondary">
                Manage your assignments, priorities and deadlines.
            </Typography>

            {modules.length === 0 && (
                <Alert severity="warning">
                    A module is required before adding an assignment.
                </Alert>
            )}

            {assignments.length === 0 ? (
                <Alert severity="info">
                    No assignments available.
                </Alert>
            ) : (
                <Grid container spacing={3}>
                    {assignments.map(assignment => (
                        <Grid
                            key={assignment.id}
                            size={{ xs: 12, sm: 6 }}
                        >
                            <AssignmentCard
                                assignment={assignment}
                                moduleName={getModuleName(assignment.moduleId)}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                                onToggleComplete={handleToggleComplete}
                            />
                        </Grid>
                    ))}
                </Grid>
            )}

            {formOpen && (
                <AssignmentForm
                    assignment={editingAssignment}
                    modules={modules}
                    onSave={handleSave}
                    onClose={handleCloseForm}
                />
            )}

            <Dialog
                open={Boolean(deletingAssignment)}
                onClose={() => setDeletingAssignment(null)}
                aria-labelledby="delete-assignment-title"
                aria-describedby="delete-assignment-description"
            >
                <DialogTitle id="delete-assignment-title">
                    Delete assignment?
                </DialogTitle>

                <DialogContent>
                    <DialogContentText id="delete-assignment-description">
                        Are you sure you want to delete
                        "{deletingAssignment?.title}"?
                        This action cannot be undone.
                    </DialogContentText>
                </DialogContent>

                <DialogActions>
                    <Button onClick={() => setDeletingAssignment(null)}>
                        Cancel
                    </Button>

                    <Button
                        color="error"
                        onClick={handleConfirmDelete}
                    >
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={Boolean(message)}
                autoHideDuration={3000}
                onClose={() => setMessage('')}
            >
                <Alert
                    severity="success"
                    onClose={() => setMessage('')}
                    variant="filled"
                >
                    {message}
                </Alert>
            </Snackbar>

        </Stack>
    )
}

export default Assignments