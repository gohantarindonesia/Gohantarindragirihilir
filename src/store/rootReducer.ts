import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import cartReducer from './cartSlice';
import userReducer from './userSlice';
import locationReducer from './locationSlice';
import restaurantReducer from './restaurantSlice';
import notificationReducer from './notificationSlice'; // Impor reducer notifikasi
import loyaltyReducer from './loyaltySlice'; // <-- Impor loyalty reducer

const rootReducer = combineReducers({
  auth: authReducer,
  cart: cartReducer,
  user: userReducer,
  location: locationReducer,
  restaurant: restaurantReducer,
  notifications: notificationReducer,
  loyalty: loyaltyReducer, // <-- Tambahkan ke root reducer
});

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;
