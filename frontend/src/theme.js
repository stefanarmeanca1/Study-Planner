import { createTheme } from '@mui/material/styles'
import { blue, teal } from '@mui/material/colors'

function createAppTheme(mode) {
    return createTheme({
        palette: {
            mode,

            primary: {
                main: mode === 'dark' ? blue[300] : blue[700]
            },

            secondary: {
                main: mode === 'dark' ? teal[300] : teal[600]
            },

            background: {
                default: mode === 'dark' ? '#121212' : '#F5F5F5',
                paper: mode === 'dark' ? '#1E1E1E' : '#FFFFFF'
            },

            text: {
                primary: mode === 'dark' ? '#F5F5F5' : '#2F4F4F',
                secondary: mode === 'dark' ? '#B0BEC5' : '#708090'
            }
        },

        typography: {
            fontFamily: 'Roboto, sans-serif',

            h4: {
                fontWeight: 700
            },

            h5: {
                fontWeight: 600
            },

            h6: {
                fontWeight: 600
            },

            button: {
                textTransform: 'none'
            }
        },

        shape: {
            borderRadius: 12
        }
    })
}

export default createAppTheme