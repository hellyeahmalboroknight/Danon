import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { styled } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Container from '@mui/material/Container'
import IconButton from '@mui/material/IconButton'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import LanguageIcon from '@mui/icons-material/Language'
import { useTranslation } from 'react-i18next'
import UploadForm from './components/UploadForm.jsx'
import SearchPanel from './components/SearchPanel.jsx'
import TrackGrid from './components/TrackGrid.jsx'
import PlayerBar from './components/PlayerBar.jsx'
import { usePlayer } from './context/PlayerContext.jsx'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000'

const AppShell = styled(Box)(({ tone }) => ({
  minHeight: '100vh',
  paddingBottom: '140px',
  background: tone,
  transition: 'background 0.4s ease',
}))

const HeaderPanel = styled(Paper)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: theme.spacing(2),
  marginBottom: theme.spacing(4),
  padding: theme.spacing(3),
  backgroundColor: theme.palette.background.paper,
}))

const defaultTone = 'linear-gradient(180deg, rgba(14,18,29,0.92), rgba(5,7,16,0.98))'

const getAverageColor = async (imageUrl) => {
  return new Promise((resolve) => {
    const image = new Image()
    image.crossOrigin = 'anonymous'
    image.src = imageUrl
    image.onload = () => {
      const canvas = document.createElement('canvas')
      const width = Math.min(100, image.naturalWidth)
      const height = Math.min(100, image.naturalHeight)
      canvas.width = width
      canvas.height = height
      const context = canvas.getContext('2d')
      context.drawImage(image, 0, 0, width, height)
      const data = context.getImageData(0, 0, width, height).data
      let red = 0
      let green = 0
      let blue = 0
      let count = 0
      for (let i = 0; i < data.length; i += 16) {
        red += data[i]
        green += data[i + 1]
        blue += data[i + 2]
        count += 1
      }
      if (!count) {
        resolve(defaultTone)
        return
      }
      red = Math.round(red / count)
      green = Math.round(green / count)
      blue = Math.round(blue / count)
      resolve(`linear-gradient(180deg, rgba(${red},${green},${blue},0.28), rgba(5,7,16,0.96))`)
    }
    image.onerror = () => resolve(defaultTone)
  })
}

export default function App() {
  const { t, i18n } = useTranslation()
  const { currentTrack, playTrack } = usePlayer()
  const [tracks, setTracks] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [genreFilter, setGenreFilter] = useState('')
  const [genres, setGenres] = useState([])
  const [loading, setLoading] = useState(false)
  const [tone, setTone] = useState(defaultTone)

  useEffect(() => {
    fetchTracks()
  }, [])

  useEffect(() => {
    if (!currentTrack?.coverUrl) {
      setTone(defaultTone)
      return
    }
    getAverageColor(`${API_BASE}${currentTrack.coverUrl}`).then(setTone)
  }, [currentTrack?.coverUrl])

  const fetchTracks = async () => {
    setLoading(true)
    try {
      const response = await axios.get(`${API_BASE}/api/tracks`)
      setTracks(response.data)
      setGenres(Array.from(new Set(response.data.map((track) => track.genre))).filter(Boolean).sort())
    } finally {
      setLoading(false)
    }
  }

  const filteredTracks = useMemo(
    () => tracks.filter((track) => {
      const query = searchTerm.trim().toLowerCase()
      const matchesSearch = query
        ? track.title.toLowerCase().includes(query) || track.author.toLowerCase().includes(query)
        : true
      const matchesGenre = genreFilter ? track.genre === genreFilter : true
      return matchesSearch && matchesGenre
    }),
    [tracks, searchTerm, genreFilter]
  )

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'ua' ? 'en' : 'ua')
  }

  return (
    <AppShell tone={tone}>
      <Container maxWidth="lg" sx={{ pt: 4 }}>
        <HeaderPanel elevation={2}>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            {t('title')}
          </Typography>
          <Button variant="contained" startIcon={<LanguageIcon />} onClick={toggleLanguage}>
            {t('languageToggle')}
          </Button>
        </HeaderPanel>

        <UploadForm onUpload={fetchTracks} />

        <Paper sx={{ p: 3, mb: 4 }}>
          <SearchPanel
            searchValue={searchTerm}
            onSearchChange={setSearchTerm}
            genreValue={genreFilter}
            onGenreChange={setGenreFilter}
            genreOptions={genres}
            onClear={() => {
              setSearchTerm('')
              setGenreFilter('')
            }}
          />
        </Paper>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : filteredTracks.length ? (
          <TrackGrid tracks={filteredTracks} onSelect={playTrack} />
        ) : (
          <Typography variant="h6" sx={{ textAlign: 'center', mt: 6 }}>
            {t('noTracks')}
          </Typography>
        )}
      </Container>
      <PlayerBar />
    </AppShell>
  )
}
