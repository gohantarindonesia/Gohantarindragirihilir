import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  restaurantId: string; // Bisa juga storeId, dll.
  itemType: 'food' | 'shop'; // Tipe item: dari restoran atau toko
}

interface CartState {
  items: CartItem[];
  totalAmount: number;
  totalQuantity: number;
  currentVendorId: string | null; // ID dari restoran atau toko saat ini
}

const initialState: CartState = {
  items: [],
  totalAmount: 0,
  totalQuantity: 0,
  currentVendorId: null,
};

// Payload sekarang membutuhkan restaurantId dan itemType
type AddItemPayload = Omit<CartItem, 'quantity'>;

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItemToCart: (state, action: PayloadAction<AddItemPayload>) => {
      const newItem = action.payload;

      // Jika item dari vendor (toko/restoran) yang berbeda, kosongkan keranjang
      if (state.currentVendorId && state.currentVendorId !== newItem.restaurantId) {
        // Di sini Anda bisa menampilkan notifikasi kepada pengguna
        console.log(`Anda hanya bisa memesan dari satu toko atau restoran dalam satu waktu. Keranjang Anda telah dikosongkan.`);
        state.items = [];
        state.totalAmount = 0;
        state.totalQuantity = 0;
        state.currentVendorId = null;
      }

      // Atur vendorId saat item pertama ditambahkan
      if (!state.currentVendorId) {
        state.currentVendorId = newItem.restaurantId;
      }

      const existingItem = state.items.find(item => item.id === newItem.id);
      if (existingItem) {
        existingItem.quantity++;
      } else {
        state.items.push({ ...newItem, quantity: 1 });
      }

      // Hitung ulang total kuantitas dan harga
      state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
      state.totalAmount = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
    },
    // ... (reducer lainnya seperti removeItemFromCart, clearCart, dll. bisa ditambahkan di sini)
  },
});

export const { addItemToCart } = cartSlice.actions;
export default cartSlice.reducer;
