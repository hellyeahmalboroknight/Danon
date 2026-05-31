const multer = require('multer')
const path = require('path')
const fs = require('fs')

const uploadBase = path.join(__dirname, '..', 'static', 'uploads')
const audioDirectory = path.join(uploadBase, 'audio')
const coverDirectory = path.join(uploadBase, 'covers')
fs.mkdirSync(audioDirectory, { recursive: true })
fs.mkdirSync(coverDirectory, { recursive: true })

const storage = multer.diskStorage({
  destination(req, file, cb) {
    const folder = file.fieldname === 'mp3File' ? audioDirectory : coverDirectory
    cb(null, folder)
  },
  filename(req, file, cb) {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, '_')
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}-${safeName}`)
  },
})

const fileFilter = (req, file, cb) => {
  const extension = path.extname(file.originalname).toLowerCase()
  if (file.fieldname === 'mp3File') {
    return ['.mp3'].includes(extension) ? cb(null, true) : cb(new Error('Invalid audio file'))
  }
  if (file.fieldname === 'coverFile') {
    return ['.jpg', '.jpeg', '.png'].includes(extension) ? cb(null, true) : cb(new Error('Invalid cover image'))
  }
  cb(null, false)
}

const upload = multer({ storage, fileFilter, limits: { fileSize: 80 * 1024 * 1024 } })
const uploadFields = upload.fields([
  { name: 'mp3File', maxCount: 1 },
  { name: 'coverFile', maxCount: 1 },
])

module.exports = { uploadFields }
