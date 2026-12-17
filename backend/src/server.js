import express from 'express'
import moduleRoutes from './routes/moduleRoutes.js'

const app = express()

const PORT = process.env.PORT || 3000

app.use(express.json())

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to the StudyPlanner API'
    })
})

app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok'
    })
})

app.use('/api/modules', moduleRoutes)

app.listen(PORT, '127.0.0.1', () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})