import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Ganti dengan antarmuka Restaurant Anda yang sebenarnya
export interface Restaurant {
  id: string;
  name: string;
  imageUrl: string;
  rating: number;
  deliveryTime: string;
}

interface RestaurantState {
  restaurants: Restaurant[];
  loading: boolean;
  error: string | null;
}

const initialState: RestaurantState = {
  restaurants: [],
  loading: false,
  error: null,
};

// Thunk untuk mengambil restoran berdasarkan ID kategori
export const fetchRestaurants = createAsyncThunk(
  'restaurants/fetchRestaurants',
  async (categoryId: string, thunkAPI) => {
    console.log(`Mengambil restoran untuk kategori: ${categoryId}`);
    // Logika pengambilan API Anda yang sebenarnya akan ada di sini
    // Untuk saat ini, kita mengembalikan data dummy secara langsung
    const dummyRestaurants: Restaurant[] = [
      {
        id: '1',
        name: 'Sate Ayam Madura (dari API)',
        imageUrl: 'https://via.placeholder.com/150/FFC107/000000?Text=Sate',
        rating: 4.5,
        deliveryTime: '25-30 min',
      },
      {
        id: '2',
        name: 'Nasi Goreng Spesial (dari API)',
        imageUrl: 'https://via.placeholder.com/150/4CAF50/FFFFFF?Text=Nasi+Goreng',
        rating: 4.8,
        deliveryTime: '20-25 min',
      },
    ];
    return dummyRestaurants;
  }
);

const restaurantSlice = createSlice({
  name: 'restaurant',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRestaurants.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRestaurants.fulfilled, (state, action) => {
        state.loading = false;
        state.restaurants = action.payload;
      })
      .addCase(fetchRestaurants.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Gagal mengambil restoran';
      });
  },
});

export default restaurantSlice.reducer;