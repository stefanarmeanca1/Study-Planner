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

import EventIcon from '@mui/icons-material/Event'
import ScheduleIcon from '@mui/icons-material/Schedule'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'

function RevisionSessionCard({
    session,
    moduleName,
    onEdit,
    onDelete,
    onToggleComplete
}) {
    return (
        <Card
            variant="outlined"
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column'
            }}
        >

            <CardContent sx={{ flexGrow: 1 }}>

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

                        <Typography color="text.secondary">
                            {moduleName}
                        </Typography>

                        <Chip
                            label={
                                session.completed
                                    ? 'Completed'
                                    : 'Planned'
                            }
                            color={
                                session.completed
                                    ? 'success'
                                    : 'primary'
                            }
                            variant="outlined"
                            size="small"
                        />

                    </Stack>

                    <Typography
                        variant="h6"
                        component="h3"
                        sx={{
                            textDecoration: session.completed
                                ? 'line-through'
                                : 'none'
                        }}
                    >
                        {session.title}
                    </Typography>

                    <Stack
                        direction="row"
                        spacing={1}
                        sx={{ alignItems: 'center' }}
                    >
                        <EventIcon color="action" />

                        <Typography>
                            {session.date}
                        </Typography>
                    </Stack>

                    <Stack
                        direction="row"
                        spacing={1}
                        sx={{ alignItems: 'center' }}
                    >
                        <ScheduleIcon color="action" />

                        <Typography>
                            {session.duration} minutes
                        </Typography>
                    </Stack>

                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={session.completed}
                                onChange={() =>
                                    onToggleComplete(session.id)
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
                    aria-label={`Edit ${session.title}`}
                    onClick={() => onEdit(session)}
                >
                    <EditIcon />
                </IconButton>

                <IconButton
                    color="error"
                    aria-label={`Delete ${session.title}`}
                    onClick={() => onDelete(session)}
                >
                    <DeleteIcon />
                </IconButton>

            </CardActions>

        </Card>
    )
}

export default RevisionSessionCard