import {
    Stack,
    Typography,
    Grid,
    Card,
    CardContent,
    LinearProgress,
    Alert,
    Button,
    Chip,
    Divider
} from '@mui/material'

import { Link } from 'react-router'

import MenuBookIcon from '@mui/icons-material/MenuBook'
import AssignmentIcon from '@mui/icons-material/Assignment'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import WarningIcon from '@mui/icons-material/Warning'
import EventIcon from '@mui/icons-material/Event'
import ScheduleIcon from '@mui/icons-material/Schedule'

import usePlanner from '../hooks/usePlanner'
import StatCard from '../components/StatCard'

import {
    getToday,
    isOverdue,
    isDueSoon
} from '../utils/dateUtils'

function Dashboard() {
    const {
        modules,
        assignments,
        revisionSessions
    } = usePlanner()

    const completedAssignments = assignments.filter(
        assignment => assignment.completed
    )

    const overdueAssignments = assignments.filter(isOverdue)

    const dueSoonAssignments = assignments.filter(isDueSoon)

    const upcomingAssignments = assignments
        .filter(assignment => !assignment.completed)
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
        .slice(0, 5)

    const upcomingSessions = revisionSessions
        .filter(session =>
            !session.completed &&
            session.date >= getToday()
        )
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 5)

    const progress = assignments.length === 0
        ? 0
        : Math.round(
            completedAssignments.length /
            assignments.length * 100
        )

    function getModuleName(moduleId) {
        const module = modules.find(module =>
            module.id === moduleId
        )

        return module?.name ?? 'Unknown module'
    }

    return (
        <Stack spacing={4}>

            <Stack spacing={1}>

                <Typography variant="h4" component="h1">
                    Dashboard
                </Typography>

                <Typography color="text.secondary">
                    Overview of your academic work and progress.
                </Typography>

            </Stack>

            <Grid container spacing={3}>

                <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                    <StatCard
                        title="Academic modules"
                        value={modules.length}
                        icon={<MenuBookIcon />}
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                    <StatCard
                        title="Total assignments"
                        value={assignments.length}
                        icon={<AssignmentIcon />}
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                    <StatCard
                        title="Completed assignments"
                        value={completedAssignments.length}
                        icon={<CheckCircleIcon />}
                        color="success.main"
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                    <StatCard
                        title="Overdue assignments"
                        value={overdueAssignments.length}
                        icon={<WarningIcon />}
                        color="error.main"
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                    <StatCard
                        title="Due soon"
                        value={dueSoonAssignments.length}
                        icon={<EventIcon />}
                        color="warning.main"
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                    <StatCard
                        title="Revision sessions"
                        value={revisionSessions.length}
                        icon={<ScheduleIcon />}
                        color="secondary.main"
                    />
                </Grid>

            </Grid>

            <Card variant="outlined">

                <CardContent>

                    <Stack spacing={2}>

                        <Typography variant="h6" component="h2">
                            Assignment progress
                        </Typography>

                        <Typography variant="h4" color="primary">
                            {progress}%
                        </Typography>

                        <LinearProgress
                            variant="determinate"
                            value={progress}
                            aria-label="Assignment completion progress"
                            sx={{
                                height: 10,
                                borderRadius: 5
                            }}
                        />

                        <Typography color="text.secondary">
                            {completedAssignments.length} of{' '}
                            {assignments.length} assignments completed.
                        </Typography>

                    </Stack>

                </CardContent>

            </Card>

            <Grid container spacing={3}>

                <Grid size={{ xs: 12, md: 6 }}>

                    <Card variant="outlined" sx={{ height: '100%' }}>

                        <CardContent>

                            <Stack spacing={3}>

                                <Typography variant="h6" component="h2">
                                    Academic modules
                                </Typography>

                                {modules.length === 0 ? (
                                    <Alert severity="info">
                                        No modules available.
                                    </Alert>
                                ) : (
                                    modules.map(module => (
                                        <Stack key={module.id} spacing={1}>

                                            <Stack
                                                direction="row"
                                                sx={{
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center'
                                                }}
                                            >
                                                <Typography>
                                                    {module.name}
                                                </Typography>

                                                <Chip
                                                    label={module.code}
                                                    size="small"
                                                    color="primary"
                                                    variant="outlined"
                                                />

                                            </Stack>

                                            <Divider />

                                        </Stack>
                                    ))
                                )}

                                <Button
                                    component={Link}
                                    to="/modules"
                                    variant="outlined"
                                >
                                    Manage modules
                                </Button>

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>

                    <Card variant="outlined" sx={{ height: '100%' }}>

                        <CardContent>

                            <Stack spacing={3}>

                                <Typography variant="h6" component="h2">
                                    Pending assignments
                                </Typography>

                                {upcomingAssignments.length === 0 ? (
                                    <Alert severity="info">
                                        No pending assignments.
                                    </Alert>
                                ) : (
                                    upcomingAssignments.map(assignment => (
                                        <Stack key={assignment.id} spacing={1}>

                                            <Typography fontWeight={600}>
                                                {assignment.title}
                                            </Typography>

                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                            >
                                                {getModuleName(assignment.moduleId)}
                                            </Typography>

                                            <Stack
                                                direction="row"
                                                sx={{
                                                    justifyContent: 'space-between',
                                                    alignItems: 'center',
                                                    flexWrap: 'wrap',
                                                    gap: 1
                                                }}
                                            >

                                                <Typography variant="body2">
                                                    Due: {assignment.dueDate}
                                                </Typography>

                                                <Chip
                                                    size="small"
                                                    label={
                                                        isOverdue(assignment)
                                                            ? 'Overdue'
                                                            : isDueSoon(assignment)
                                                                ? 'Due soon'
                                                                : 'Pending'
                                                    }
                                                    color={
                                                        isOverdue(assignment)
                                                            ? 'error'
                                                            : isDueSoon(assignment)
                                                                ? 'warning'
                                                                : 'primary'
                                                    }
                                                    variant="outlined"
                                                />

                                            </Stack>

                                            <Divider />

                                        </Stack>
                                    ))
                                )}

                                <Button
                                    component={Link}
                                    to="/assignments"
                                    variant="outlined"
                                >
                                    Manage assignments
                                </Button>

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>

                <Grid size={12}>

                    <Card variant="outlined">

                        <CardContent>

                            <Stack spacing={3}>

                                <Typography variant="h6" component="h2">
                                    Upcoming revision sessions
                                </Typography>

                                {upcomingSessions.length === 0 ? (
                                    <Alert severity="info">
                                        No upcoming revision sessions.
                                    </Alert>
                                ) : (
                                    upcomingSessions.map(session => (
                                        <Stack key={session.id} spacing={1}>

                                            <Typography fontWeight={600}>
                                                {session.title}
                                            </Typography>

                                            <Typography color="text.secondary">
                                                {getModuleName(session.moduleId)}
                                            </Typography>

                                            <Typography variant="body2">
                                                {session.date} — {session.duration} minutes
                                            </Typography>

                                            <Divider />

                                        </Stack>
                                    ))
                                )}

                                <Button
                                    component={Link}
                                    to="/modules"
                                    variant="outlined"
                                >
                                    Manage revision sessions
                                </Button>

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>

            </Grid>

        </Stack>
    )
}

export default Dashboard