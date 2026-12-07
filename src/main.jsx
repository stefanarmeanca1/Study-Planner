import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { BrowserRouter }  from 'react-router'
import { CssBaseline }    from '@mui/material'
import { ThemeProvider }  from '@mui/material/styles'

import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'

import App   from './App.jsx'
import PlannerProvider from './context/PlannerProvider'
import theme from './theme.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <PlannerProvider>
          <App />
        </PlannerProvider>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
