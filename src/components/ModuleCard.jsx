import {
    Card,
    CardContent,
    Typography,
    Stack,
    Chip
} from '@mui/material'

import MenuBookIcon from '@mui/icons-material/MenuBook'

function ModuleCard({ module }) {
    return(
        <Card variant="outlined" sx={{height: '100%'}}>

            <CardContent>

                <Stack spacing={2}>

                    <Stack
                    direction="row"
                    sw = {{
                    justifyContent: "space-between",
                    alignItems: "center"}}>

                        <MenuBookIcon color="primary" />

                        <Chip
                        label={module.code}
                        size="small"
                        color="primary"
                        variant="outlined" />

                    </Stack>

                    <Typography variant="h6" component="h2">
                        {module.name}
                    </Typography>

                    <Typography color="text.secondary">
                        {module.description}
                    </Typography>

                </Stack>

            </CardContent>

        </Card>
    )
}

export default ModuleCard