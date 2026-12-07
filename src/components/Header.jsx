import { AppBar, Toolbar, Typography, Stack } from '@mui/material'
import SchoolIcon from '@mui/icons-material/School'

function Header() {
    return(
        <AppBar position="static">

            <Toolbar>

                <Stack direction="row" spacing={2} alignItems="center">

                    <SchoolIcon />

                    <Typography variant="h6">
                        Study Planner
                    </Typography>

                </Stack>

            </Toolbar>

        </AppBar>
    )
}

export default Header