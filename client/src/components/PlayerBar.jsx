import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { styled } from '@mui/material/styles'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import PauseIcon from '@mui/icons-material/Pause'
import { usePlayer } from '../context/PlayerContext.jsx'

const Bar = styled(AppBar)(({ theme }) => ({
  top: 'auto',
  bottom: 0,
  backgroundColor: theme.palette.primary.dark,
  borderTop: `1px solid rgba(255,255,255,0.12)`,
}))

export default function PlayerBar() {
  const { t } = useTranslation()
  const audioRef = useRef(null)
  const { currentTrack, isPlaying, togglePlay, stopPlayback } = usePlayer()

  useEffect(() => {
    if (!audioRef.current) {
      return
    }
    if (isPlaying) {
      audioRef.current.play().catch(() => {})
      return
    }
    audioRef.current.pause()
  }, [isPlaying, currentTrack])

  useEffect(() => {
    if (!audioRef.current) {
      return
    }
    const handleEnded = () => {
      stopPlayback()
    }
    const node = audioRef.current
    node.addEventListener('ended', handleEnded)
    return () => node.removeEventListener('ended', handleEnded)
  }, [stopPlayback])

  const audioSource = currentTrack ? `${import.meta.env.VITE_API_BASE}${currentTrack.mp3Url}` : ''

  return (
    <Bar position="fixed">
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <IconButton color="inherit" disabled={!currentTrack} onClick={togglePlay}>
            {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
          </IconButton>
          <Box>
            <Typography variant="subtitle1" noWrap>
              {currentTrack?.title || t('playerReady')}
            </Typography>
            <Typography variant="body2" color="text.secondary" noWrap>
              {currentTrack?.author || t('playerReady')}
            </Typography>
          </Box>
        </Box>
        <Typography variant="caption" color="text.secondary">
          {currentTrack?.genre || ''}
        </Typography>
      </Toolbar>
      <audio ref={audioRef} src={audioSource} preload="metadata" />
    </Bar>
  )
}
