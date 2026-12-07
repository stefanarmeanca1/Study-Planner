import { Typography, Stack } from '@mui/material'

function Dashboard() {
    return (
        <Stack spacing={2}>

            <Typography variant="h4" component="h1">
                Dashboard
            </Typography>

            <Typography color="text.secondary">
                Overview of your academic activies.
            </Typography>

        </Stack>
    )
}

export default Dashboard