import {
    Stack,
    Typography,
    Grid,
    Alert
} from '@mui/material'

import usePlanner from '../hooks/usePlanner'
import ModuleCard from '../components/ModuleCard'

function Modules() {
    const { modules } = usePlanner()

    return (
        <Stack spacing={3}>
            <Typography variant="h4" component="h1">
                Modules
            </Typography>

            <Typography color="text.secondary">
                View and manage your academic modules.
            </Typography>

            {modules.length === 0 ? (
                <Alert severity="info">
                    No modules available.
                </Alert>
            ) : (
                <Grid container spacing={3}>
                    {modules.map(module => (
                        <Grid
                            key={module.id}
                            size={{ xs: 12, sm: 6 }}
                        >
                            <ModuleCard module={module} />
                        </Grid>
                    ))}
                </Grid>
            )}
        </Stack>
    )
}

export default Modules