import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

// Ganti dengan path ke API client Anda jika ada, atau gunakan fetch langsung
// import apiClient from '../../services/apiClient'; 

interface TrackEventPayload {
  eventName: string;
  properties: object;
  userId?: string;
}

// Async Thunk untuk mengirim event ke backend
export const trackEvent = createAsyncThunk(
  'analytics/trackEvent',
  async (payload: TrackEventPayload, { rejectWithValue }) => {
    try {
      // Asumsi base URL untuk API adalah http://localhost:3000/api
      // Sesuaikan dengan URL backend Anda
      const response = await fetch('http://localhost:3000/api/analytics/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        return rejectWithValue(errorData.message || 'Failed to track event');
      }

      const data = await response.json();
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message || 'An unknown error occurred');
    }
  }
);

interface AnalyticsState {
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  lastEvent: string | null;
  error: string | null;
}

const initialState: AnalyticsState = {
  status: 'idle',
  lastEvent: null,
  error: null,
};

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(trackEvent.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(trackEvent.fulfilled, (state, action: PayloadAction<any>) => {
        state.status = 'succeeded';
        state.lastEvent = action.meta.arg.eventName;
      })
      .addCase(trackEvent.rejected, (state, action: PayloadAction<unknown>) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
  },
});

export default analyticsSlice.reducer;
