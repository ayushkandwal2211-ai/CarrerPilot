
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

const careerRoutes = require('./routes/careerRoutes')
const authRoutes = require('./routes/authRoutes')

const app = express()

app.use(cors())
app.use(express.json())

// Home route
app.get('/', (req, res) => {
    res.send('CareerPilot Backend is Running!')
})

// Test route
app.get('/api/test', (req, res) => {
    res.json({
        message: 'Backend API is working successfully!'
    })
})

// Career recommendation routes
app.use('/api/career', careerRoutes)
app.use('/api/auth', authRoutes)

// Server port
const PORT = process.env.PORT || 5000

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)

    .then(() => {
        console.log('MongoDB Connected Successfully!')
        console.log('Connected Database:', mongoose.connection.name)

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
        })
    })
    .catch((error) => {
        console.log('MongoDB Connection Failed:', error.message)
    })
