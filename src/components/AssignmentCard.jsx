import {
    Card,
    CardContent,
    CardActions,
    Typography,
    Stack,
    Chip,
    Checkbox,
    FormControlLabel,
    IconButton
} from '@mui/material'

import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'

const priorityColors = {
    low: 'success',
    medium: 'warning',
    high: 'error'
}

function AssignmentCard({
    assignment,
    moduleName,
    onEdit,
    onDelete,
    onToggleComplete
}) {
    return (
        <Card variant="outlined" sx={{ height: '100%' }}>
            <CardContent>
                <Stack spacing={2}>

                    <Stack
                        direction="row"
                        sx={{
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: 1
                        }}
                    >
                        <Typography variant="body2" color="text.secondary">
                            {moduleName}
                        </Typography>

                        <Chip
                            label={assignment.priority}
                            color={priorityColors[assignment.priority]}
                            size="small"
                            variant="outlined"
                        />
                    </Stack>

                    <Typography
                        variant="h6"
                        component="h2"
                        sx={{
                            textDecoration: assignment.completed
                                ? 'line-through'
                                : 'none'
                        }}
                    >
                        {assignment.title}
                    </Typography>

                    <Typography color="text.secondary">
                        {assignment.description}
                    </Typography>

                    <Typography variant="body2">
                        Due date: {assignment.dueDate}
                    </Typography>

                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={assignment.completed}
                                onChange={() =>
                                    onToggleComplete(assignment.id)
                                }
                            />
                        }
                        label="Completed"
                    />

                </Stack>
            </CardContent>

            <CardActions sx={{ justifyContent: 'flex-end' }}>
                <IconButton
                    color="primary"
                    aria-label={`Edit ${assignment.title}`}
                    onClick={() => onEdit(assignment)}
                >
                    <EditIcon />
                </IconButton>

                <IconButton
                    color="error"
                    aria-label={`Delete ${assignment.title}`}
                    onClick={() => onDelete(assignment)}
                >
                    <DeleteIcon />
                </IconButton>
            </CardActions>
        </Card>
    )
}

export default AssignmentCard