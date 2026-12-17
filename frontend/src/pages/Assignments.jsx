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
import AssignmentFilters from '../components/AssignmentFilters'

import {
    defaultFilters,
    filterAssignments,
    sortAssignments
} from '../utils/assignmentUtils'

function Assignments() {
    const {
        modules,
        assignments,
        setAssignments
    } = usePlanner()

    const [formOpen, setFormOpen] = useState(false)
    const [editingAssignment, setEditingAssignment] = useState(null)
    const [deletingAssignment, setDeletingAssignment] = useState(null)

    const [message, setMessage] = useState('')
    const [filters, setFilters] = useState(defaultFilters)

    const visibleAssignments = sortAssignments(
        filterAssignments(assignments, filters),
        filters.sortBy
    )

    function handleFilterChange(name, value) {
        setFilters(previous => ({
            ...previous,
            [name]: value
        }))
    }

    function handleResetFilters() {
        setFilters(defaultFilters)
    }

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

        } else {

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

    function handleToggleComplete(assignmentId) {
        setAssignments(previous =>
            previous.map(assignment =>
                assignment.id === assignmentId
                    ? {
                        ...assignment,
                        completed: !assignment.completed
                    }
                    : assignment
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

                <Stack spacing={1}>

                    <Typography variant="h4" component="h1">
                        Assignments
                    </Typography>

                    <Typography color="text.secondary">
                        Manage and organize your academic assignments.
                    </Typography>

                </Stack>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAdd}
                    disabled={modules.length === 0}
                >
                    Add assignment
                </Button>

            </Stack>

            {modules.length === 0 && (
                <Alert severity="warning">
                    Create a module before adding an assignment.
                </Alert>
            )}

            <AssignmentFilters
                modules={modules}
                filters={filters}
                onChange={handleFilterChange}
                onReset={handleResetFilters}
            />

            <Typography
                color="text.secondary"
                role="status"
            >
                Showing {visibleAssignments.length} of{' '}
                {assignments.length} assignments.
            </Typography>

            {assignments.length === 0 ? (

                <Alert severity="info">
                    No assignments available. Add an assignment to get started.
                </Alert>

            ) : visibleAssignments.length === 0 ? (

                <Alert
                    severity="info"
                    action={
                        <Button
                            color="inherit"
                            size="small"
                            onClick={handleResetFilters}
                        >
                            Reset filters
                        </Button>
                    }
                >
                    No assignments match the selected filters.
                </Alert>

            ) : (

                <Grid container spacing={3}>

                    {visibleAssignments.map(assignment => (

                        <Grid
                            key={assignment.id}
                            size={{ xs: 12, sm: 6 }}
                        >

                            <AssignmentCard
                                assignment={assignment}
                                moduleName={
                                    getModuleName(assignment.moduleId)
                                }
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
                    Delete assignment
                </DialogTitle>

                <DialogContent>

                    <DialogContentText id="delete-assignment-description">
                        Are you sure you want to delete{' '}
                        {deletingAssignment?.title}?
                        This action cannot be undone.
                    </DialogContentText>

                </DialogContent>

                <DialogActions>

                    <Button
                        onClick={() => setDeletingAssignment(null)}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        color="error"
                        onClick={handleConfirmDelete}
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

export default Assignments