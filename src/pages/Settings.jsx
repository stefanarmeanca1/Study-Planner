import { Typography, Stack } from '@mui/material'

function Settings() {
    return (
        <Stack spacing={2}>

            <Typography variant="h4" component="h1">
                Settings
            </Typography>

            <Typography color="text.secondary">
                Manage your study planner preferences.
            </Typography>

        </Stack>
    )
}

export default Settings