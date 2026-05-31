import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  track: null,
  isPlaying: false,
};

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    setTrack(state, action) {
      state.track = action.payload;
      state.isPlaying = true;
    },
    setPlaying(state, action) {
      state.isPlaying = action.payload;
    },
    clearTrack(state) {
      state.track = null;
      state.isPlaying = false;
    },
  },
});

export const { setTrack, setPlaying, clearTrack } = playerSlice.actions;
export default playerSlice.reducer;
