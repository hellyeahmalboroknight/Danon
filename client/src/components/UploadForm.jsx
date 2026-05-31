import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'

const genreOptions = ['Pop', 'Hip Hop', 'Electronic', 'Rock', 'Jazz', 'Classical', 'Indie', 'Soul']

export default function UploadForm({ onUpload }) {
  const { t } = useTranslation()
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [genre, setGenre] = useState('')
  const [mp3File, setMp3File] = useState(null)
  const [coverFile, setCoverFile] = useState(null)
  const [statusMessage, setStatusMessage] = useState('')

  const handleUpload = async (event) => {
    event.preventDefault()
    if (!mp3File) {
      setStatusMessage(t('audioRequired'))
      return
    }
    const formData = new FormData()
    formData.append('title', title)
    formData.append('author', author)
    formData.append('genre', genre)
    formData.append('mp3File', mp3File)
    if (coverFile) {
      formData.append('coverFile', coverFile)
    }
    const response = await fetch(`${import.meta.env.VITE_API_BASE}/api/tracks`, {
      method: 'POST',
      body: formData,
    })
    if (response.ok) {
      setTitle('')
      setAuthor('')
      setGenre('')
      setMp3File(null)
      setCoverFile(null)
      setStatusMessage(t('uploadedSuccess'))
      onUpload()
      return
    }
    setStatusMessage(t('uploadError'))
  }

  return (
    <Paper sx={{ p: 3, mb: 4 }} elevation={2}>
      <Typography variant="h6" gutterBottom>
        {t('uploadTitle')}
      </Typography>
      <Stack component="form" spacing={2} onSubmit={handleUpload}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label={t('titlePlaceholder')}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder={t('titlePlaceholder')}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label={t('authorPlaceholder')}
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              placeholder={t('authorPlaceholder')}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              select
              fullWidth
              label={t('genreLabel')}
              value={genre}
              onChange={(event) => setGenre(event.target.value)}
            >
              {genreOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} md={6}>
            <Button variant="outlined" component="label" fullWidth>
              {mp3File ? mp3File.name : t('selectAudio')}
              <input
                hidden
                accept="audio/mpeg"
                type="file"
                onChange={(event) => setMp3File(event.target.files?.[0] || null)}
              />
            </Button>
          </Grid>
          <Grid item xs={12} md={6}>
            <Button variant="outlined" component="label" fullWidth>
              {coverFile ? coverFile.name : t('selectCover')}
              <input
                hidden
                accept="image/png, image/jpeg"
                type="file"
                onChange={(event) => setCoverFile(event.target.files?.[0] || null)}
              />
            </Button>
          </Grid>
        </Grid>
        <Button type="submit" variant="contained" startIcon={<CloudUploadIcon />}>
          {t('uploadButton')}
        </Button>
        <Typography variant="body2" color="text.secondary">
          {statusMessage}
        </Typography>
      </Stack>
    </Paper>
  )
}
