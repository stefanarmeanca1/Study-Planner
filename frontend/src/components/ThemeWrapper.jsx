import { useMemo } from 'react'
import { ThemeProvider, CssBaseline } from '@mui/material'

import usePlanner from '../hooks/usePlanner'
import createAppTheme from '../theme'

function ThemeWrapper({ children }) {
    const { themeMode } = usePlanner()

    const theme = useMemo(
        () => createAppTheme(themeMode),
        [themeMode]
    )

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    )
}

export default ThemeWrapper