const express = require('express')
const { uploadFields } = require('../middleware/uploadMiddleware')
const { createTrackFactory, listTracksFactory } = require('../controllers/trackController')

function trackRouter(prisma) {
  const router = express.Router()
  const listTracks = listTracksFactory(prisma)
  const createTrack = createTrackFactory(prisma)
  router.get('/', listTracks)
  router.post('/', uploadFields, createTrack)
  return router
}

module.exports = { trackRouter }
