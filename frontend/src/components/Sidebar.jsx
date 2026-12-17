
import {
    Box,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography
} from '@mui/material'

import { Link, useLocation } from 'react-router'

import DashboardIcon  from '@mui/icons-material/Dashboard'
import MenuBookIcon   from '@mui/icons-material/MenuBook'
import AssignmentIcon from '@mui/icons-material/Assignment'
import SettingsIcon   from '@mui/icons-material/Settings'

const navigation = [
    {
        label: 'Dashboard',
        path:  '/',
        icon:  <DashboardIcon />
    },
    {
        label: 'Modules',
        path:  '/modules',
        icon:  <MenuBookIcon />
    },
    {
        label: 'Assignments',
        path:  '/assignments',
        icon:  <AssignmentIcon />
    },
    {
        label: 'Settings',
        path:  '/settings',
        icon:  <SettingsIcon />
    }
]

function Sidebar({ onNavigate }) {

    const location = useLocation()

    return (
        <Box
            component="nav"
            aria-label="Main navigation"
            sx={{
                height: '100%',
                boxSizing: 'border-box',
                width: 240,
                flexShrink: 0,
                backgroundColor: 'background.paper',
                borderRight: 1,
                borderColor: 'divider',
                p: 2
            }}
        >

            <Typography
                variant="overline"
                color="text.secondary"
                sx={{ px: 2 }}
            >
                Workspace
            </Typography>

            <List>

                {navigation.map((item) => (

                    <ListItemButton
                        key={item.path}
                        component={Link}
                        to={item.path}
                        onClick={onNavigate}
                        selected={location.pathname === item.path}
                        aria-current={
                            location.pathname === item.path
                                ? 'page'
                                : undefined
                        }
                        sx={{
                            borderRadius: 2,
                            mb: 1
                        }}
                    >

                        <ListItemIcon>
                            {item.icon}
                        </ListItemIcon>

                        <ListItemText primary={item.label} />

                    </ListItemButton>

                ))}

            </List>

        </Box>
    )
}

export default Sidebar
