import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

// Simple route
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the server 👋' })
})

// Example route file
import exampleRoutes from './routes/example.js'
app.use('/api/example', exampleRoutes)

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`)
})
