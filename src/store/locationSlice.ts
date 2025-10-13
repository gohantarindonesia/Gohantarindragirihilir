import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Region } from 'react-native-maps';

interface LocationState {
  address: string;
  coordinate: Region | null;
}

const initialState: LocationState = {
  address: 'Lokasi Belum Dipilih',
  coordinate: null,
};

const locationSlice = createSlice({
  name: 'location',
  initialState,
  reducers: {
    setLocation: (state, action: PayloadAction<{ address: string; coordinate: Region }>) => {
      state.address = action.payload.address;
      state.coordinate = action.payload.coordinate;
    },
  },
});

export const { setLocation } = locationSlice.actions;
export default locationSlice.reducer;