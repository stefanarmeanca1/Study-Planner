import {
    Card,
    CardContent,
    CardActions,
    Typography,
    Stack,
    Chip,
    IconButton
} from '@mui/material'

import MenuBookIcon from '@mui/icons-material/MenuBook'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'

function ModuleCard({ module, onEdit, onDelete }) {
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
                            alignItems: 'center'
                        }}
                    >
                        <MenuBookIcon color="primary" />

                        <Chip
                            label={module.code}
                            size="small"
                            color="primary"
                            variant="outlined"
                        />
                    </Stack>

                    <Typography variant="h6" component="h3">
                        {module.name}
                    </Typography>

                    <Typography color="text.secondary">
                        {module.description}
                    </Typography>

                </Stack>

            </CardContent>

            <CardActions sx={{ justifyContent: 'flex-end' }}>

                <IconButton
                    color="primary"
                    aria-label={`Edit ${module.name}`}
                    onClick={() => onEdit(module)}
                >
                    <EditIcon />
                </IconButton>

                <IconButton
                    color="error"
                    aria-label={`Delete ${module.name}`}
                    onClick={() => onDelete(module)}
                >
                    <DeleteIcon />
                </IconButton>

            </CardActions>

        </Card>
    )
}

export default ModuleCard