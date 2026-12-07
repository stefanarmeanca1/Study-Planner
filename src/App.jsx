import { Container, Typography } from '@mui/material'

function App() {
    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>

            <Typography variant="h4" component="h1">
                Study Planner
            </Typography>

            <Typography color="text.secondary">
                Helps you organize your academic work.
            </Typography>

        </Container>
    )
}

export default App