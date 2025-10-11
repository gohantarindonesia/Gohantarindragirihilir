import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { NotificationContent } from 'expo-notifications';

interface NotificationsState {
  list: NotificationContent[];
}

const initialState: NotificationsState = {
  list: [],
};

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (state, action: PayloadAction<NotificationContent>) => {
      // Tambahkan notifikasi baru di awal array
      state.list.unshift(action.payload);
    },
    clearNotifications: (state) => {
      state.list = [];
    },
  },
});

export const { addNotification, clearNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;
