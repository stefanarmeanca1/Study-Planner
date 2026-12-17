import {
    AppBar,
    Toolbar,
    Typography,
    Stack,
    IconButton
     } from '@mui/material'

import SchoolIcon from '@mui/icons-material/School'
import MenuIcon   from '@mui/icons-material/Menu'

function Header({ onMenuClick }) {
    return(
        <AppBar position="static">

            <Toolbar>

                <IconButton
                color="inherit"
                aria-label="Open navigation menu"
                onClick={onMenuClick}
                sx={{
                    display: {xs: 'inline-flex', md: 'none' },
                    mr: 2
                }}>

                    <MenuIcon />

                </IconButton>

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