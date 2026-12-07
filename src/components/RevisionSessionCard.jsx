import {
    Card,
    CardContent,
    Typography,
    Stack,
    Chip
} from '@mui/material'

import EventIcon from '@mui/icons-material/Event'
import ScheduleIcon from '@mui/icons-material/Schedule'

function RevisionSessionCard({ session, moduleName }) {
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
                        <Typography color="text.secondary" variant="body2">
                            {moduleName}
                        </Typography>

                        <Chip
                            label={session.completed ? 'Completed' : 'Planned'}
                            color={session.completed ? 'success' : 'primary'}
                            variant="outlined"
                            size="small"
                        />
                    </Stack>

                    <Typography variant="h6" component="h3">
                        {session.title}
                    </Typography>

                    <Stack
                        direction="row"
                        spacing={1}
                        sx={{ alignItems: 'center' }}
                    >
                        <EventIcon color="primary" fontSize="small" />

                        <Typography variant="body2">
                            {session.date}
                        </Typography>
                    </Stack>

                    <Stack
                        direction="row"
                        spacing={1}
                        sx={{ alignItems: 'center' }}
                    >
                        <ScheduleIcon color="primary" fontSize="small" />

                        <Typography variant="body2">
                            {session.duration} minutes
                        </Typography>
                    </Stack>

                </Stack>

            </CardContent>

        </Card>
    )
}

export default RevisionSessionCard