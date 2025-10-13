import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  notifications: any[];
}

const initialState: UserState = {
  notifications: [],
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    addNotification: (state, action: PayloadAction<any>) => {
      state.notifications.push(action.payload);
    },
  },
});

export const { addNotification } = userSlice.actions;
export default userSlice.reducer;