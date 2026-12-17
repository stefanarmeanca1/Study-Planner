import { Typography, Stack, Button } from '@mui/material'
import { Link }                      from 'react-router'

function NotFound() {
    return(
        <Stack spacing={2} alignItems="center" sx={{ py: 8 }}>

            <Typography variant="h2" component="h1" color="primary">
                404
            </Typography>

            <Typography variant="h5" component="h2">
                Page not found
            </Typography>

            <Typography color="text.secondary">
                The page you are looking for does not exist.
            </Typography>

            <Button variant="contained" component={Link} to="/">
                Back to Dashboard
            </Button>

        </Stack>
    )
}

export default NotFound