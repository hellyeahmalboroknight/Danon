import { createContext, useContext, useMemo, useState } from 'react'

const PlayerContext = createContext(null)

export function PlayerProvider({ children }) {
  const [currentTrack, setCurrentTrack] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const playTrack = (track) => {
    setCurrentTrack(track)
    setIsPlaying(true)
  }

  const togglePlay = () => {
    setIsPlaying((value) => !value)
  }

  const stopPlayback = () => {
    setIsPlaying(false)
  }

  const value = useMemo(
    () => ({ currentTrack, isPlaying, playTrack, togglePlay, stopPlayback }),
    [currentTrack, isPlaying]
  )

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
}

export function usePlayer() {
  const context = useContext(PlayerContext)
  if (!context) {
    throw new Error('usePlayer must be used within PlayerProvider')
  }
  return context
}
