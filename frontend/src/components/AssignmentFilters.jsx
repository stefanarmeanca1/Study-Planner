import {
    Card,
    CardContent,
    Stack,
    Grid,
    TextField,
    MenuItem,
    Typography,
    Button
} from '@mui/material'

import FilterListIcon from '@mui/icons-material/FilterList'
import RestartAltIcon from '@mui/icons-material/RestartAlt'

function AssignmentFilters({
    modules,
    filters,
    onChange,
    onReset
}) {
    function handleChange(event) {
        const { name, value } = event.target

        onChange(name, value)
    }

    return (
        <Card variant="outlined">

            <CardContent>

                <Stack spacing={3}>

                    <Stack
                        direction="row"
                        spacing={2}
                        sx={{ alignItems: 'center' }}
                    >
                        <FilterListIcon color="primary" />

                        <Typography variant="h6" component="h2">
                            Filters and sorting
                        </Typography>
                    </Stack>

                    <Grid container spacing={2}>

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>

                            <TextField
                                select
                                fullWidth
                                name="moduleId"
                                label="Module"
                                value={filters.moduleId}
                                onChange={handleChange}
                            >
                                <MenuItem value="all">
                                    All modules
                                </MenuItem>

                                {modules.map(module => (
                                    <MenuItem
                                        key={module.id}
                                        value={module.id}
                                    >
                                        {module.name}
                                    </MenuItem>
                                ))}
                            </TextField>

                        </Grid>

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>

                            <TextField
                                select
                                fullWidth
                                name="priority"
                                label="Priority"
                                value={filters.priority}
                                onChange={handleChange}
                            >
                                <MenuItem value="all">All priorities</MenuItem>
                                <MenuItem value="low">Low</MenuItem>
                                <MenuItem value="medium">Medium</MenuItem>
                                <MenuItem value="high">High</MenuItem>
                            </TextField>

                        </Grid>

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>

                            <TextField
                                select
                                fullWidth
                                name="status"
                                label="Status"
                                value={filters.status}
                                onChange={handleChange}
                            >
                                <MenuItem value="all">All statuses</MenuItem>
                                <MenuItem value="pending">Pending</MenuItem>
                                <MenuItem value="completed">Completed</MenuItem>
                            </TextField>

                        </Grid>

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>

                            <TextField
                                select
                                fullWidth
                                name="deadline"
                                label="Deadline"
                                value={filters.deadline}
                                onChange={handleChange}
                            >
                                <MenuItem value="all">All deadlines</MenuItem>
                                <MenuItem value="overdue">Overdue</MenuItem>
                                <MenuItem value="dueSoon">Due soon</MenuItem>
                            </TextField>

                        </Grid>

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>

                            <TextField
                                select
                                fullWidth
                                name="sortBy"
                                label="Sort by"
                                value={filters.sortBy}
                                onChange={handleChange}
                            >
                                <MenuItem value="dateAsc">
                                    Deadline: earliest first
                                </MenuItem>

                                <MenuItem value="dateDesc">
                                    Deadline: latest first
                                </MenuItem>

                                <MenuItem value="titleAsc">
                                    Title: A-Z
                                </MenuItem>

                                <MenuItem value="titleDesc">
                                    Title: Z-A
                                </MenuItem>

                                <MenuItem value="priorityDesc">
                                    Priority: highest first
                                </MenuItem>

                                <MenuItem value="priorityAsc">
                                    Priority: lowest first
                                </MenuItem>
                            </TextField>

                        </Grid>

                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>

                            <Button
                                variant="outlined"
                                startIcon={<RestartAltIcon />}
                                onClick={onReset}
                                fullWidth
                                sx={{ height: '100%', minHeight: 48 }}
                            >
                                Reset filters
                            </Button>

                        </Grid>

                    </Grid>

                </Stack>

            </CardContent>

        </Card>
    )
}

export default AssignmentFilters