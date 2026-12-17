import {
    Card,
    CardContent,
    Typography,
    Stack
} from '@mui/material'

function StatCard({ title, value, icon, color = 'primary.main' }) {
    return (
        <Card variant="outlined" sx={{ height: '100%' }}>

            <CardContent>

                <Stack spacing={2}>

                    <Stack
                        direction="row"
                        sx={{
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}
                    >
                        <Typography color="text.secondary">
                            {title}
                        </Typography>

                        <Stack sx={{ color }}>
                            {icon}
                        </Stack>

                    </Stack>

                    <Typography
                        variant="h4"
                        sx={{ color }}
                    >
                        {value}
                    </Typography>

                </Stack>

            </CardContent>

        </Card>
    )
}

export default StatCard