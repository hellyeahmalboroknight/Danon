const createTrackFactory = (prisma) => async (req, res) => {
  const mp3Upload = req.files.mp3File?.[0]
  if (!mp3Upload) {
    return res.status(400).json({ error: 'Audio file is required' })
  }
  const coverUpload = req.files.coverFile?.[0]
  const title = (req.body.title || '').trim() || 'Untitled'
  const author = (req.body.author || '').trim() || 'Unknown artist'
  const genre = (req.body.genre || '').trim() || 'Unknown'
  const mp3Url = `/uploads/audio/${mp3Upload.filename}`
  const coverUrl = coverUpload ? `/uploads/covers/${coverUpload.filename}` : ''
  const track = await prisma.track.create({
    data: {
      title,
      author,
      genre,
      mp3Url,
      coverUrl,
    },
  })
  res.status(201).json(track)
}

const listTracksFactory = (prisma) => async (req, res) => {
  const tracks = await prisma.track.findMany({
    orderBy: { createdAt: 'desc' },
  })
  res.json(tracks)
}

module.exports = { createTrackFactory, listTracksFactory }
