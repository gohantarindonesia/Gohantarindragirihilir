import { configureStore } from '@reduxjs/toolkit';
// 1. Impor rootReducer dan juga tipenya, RootState
import rootReducer, { RootState } from './rootReducer';

export const store = configureStore({
  reducer: rootReducer,
});

// 2. Ekspor tipe AppDispatch dan RootState dari satu file ini
export type AppDispatch = typeof store.dispatch;
export type { RootState }; // Mengekspor kembali tipe RootState
