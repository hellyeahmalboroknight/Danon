const express = require('express')
const cors = require('cors')
const path = require('path')
const { PrismaClient } = require('@prisma/client')
const { trackRouter } = require('./routes/trackRoutes')

const app = express()
const prisma = new PrismaClient()
const port = process.env.PORT || 3000

app.use(cors({ origin: true }))
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'static', 'uploads')))
app.use('/api/tracks', trackRouter(prisma))

app.get('/api/status', (req, res) => {
  res.json({ status: 'ok' })
})

app.listen(port, () => {
  console.log(`Server listening on ${port}`)
})
