import { createTheme }      from '@mui/material/styles'
import { blue, teal }       from '@mui/material/colors'

const theme = createTheme({
    palette: {

        primary: {
            main: blue[700],
        },

        secondary: {
            main: teal[600],
        },

        background: {
            default: 'whitesmoke',
            paper: 'white',
        },

        text: {
            primary: 'darkslategray',
            secondary: 'slategray',
        },
    },

    typography: {
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',

        h4: {
            fontWeight: 700,
        },

        h5: {
            fontWeight: 600,
        },

        h6: {
            fontWeight: 600,
        },

        button: {
            textTransform: 'none',
        },
    },

    shape: {
        borderRadius: 12,
    },
})

export default theme