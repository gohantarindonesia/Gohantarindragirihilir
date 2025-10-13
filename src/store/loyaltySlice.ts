import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { getDatabase, ref, get, runTransaction, push, set } from 'firebase/database';

// --- INTERFACES ---
// Interface untuk voucher yang dimiliki pengguna
export interface UserVoucher {
  id: string;
  name: string;
  code: string;
  status: 'active' | 'used' | 'expired';
}

// Interface untuk voucher yang bisa ditukar (seperti di GoPointsScreen)
export interface RedeemableVoucher {
  id: string;
  name: string;
  points: number;
  image: string;
}

interface LoyaltyState {
  points: number;
  vouchers: UserVoucher[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: LoyaltyState = {
  points: 0,
  vouchers: [],
  status: 'idle',
  error: null,
};

// --- ASYNC THUNKS ---

// Thunk untuk mengambil semua data loyalitas pengguna
export const fetchLoyaltyData = createAsyncThunk(
  'loyalty/fetchLoyaltyData',
  async (userId: string, { rejectWithValue }) => {
    try {
      const db = getDatabase();
      const loyaltyRef = ref(db, `users/${userId}/loyalty`);
      const snapshot = await get(loyaltyRef);
      if (snapshot.exists()) {
        const data = snapshot.val();
        const fetchedVouchers: UserVoucher[] = [];
        if (data.vouchers) {
          Object.keys(data.vouchers).forEach(key => {
            fetchedVouchers.push({ id: key, ...data.vouchers[key] });
          });
        }
        return { points: data.points || 0, vouchers: fetchedVouchers };
      } else {
        return { points: 0, vouchers: [] };
      }
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

// Thunk untuk menukar poin dengan voucher
export const redeemVoucher = createAsyncThunk(
  'loyalty/redeemVoucher',
  async ({ userId, voucher }: { userId: string; voucher: RedeemableVoucher }, { rejectWithValue }) => {
    try {
      const db = getDatabase();
      const pointsRef = ref(db, `users/${userId}/loyalty/points`);

      // Gunakan transaksi untuk memastikan operasi atomik
      const { committed, snapshot } = await runTransaction(pointsRef, (currentPoints) => {
        if (currentPoints === null) currentPoints = 0;
        if (currentPoints < voucher.points) {
          // Abort transaction
          return;
        }
        return currentPoints - voucher.points;
      });

      if (!committed) {
        throw new Error('Poin tidak cukup untuk menukar voucher ini.');
      }

      // Jika transaksi berhasil, tambahkan voucher baru ke daftar pengguna
      const newVoucherRef = push(ref(db, `users/${userId}/loyalty/vouchers`));
      const newVoucherData: Omit<UserVoucher, 'id'> = {
        name: voucher.name,
        code: `GO-${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
        status: 'active',
      };
      await set(newVoucherRef, newVoucherData);

      // Kembalikan poin baru dan voucher yang baru ditambahkan
      return {
        newPoints: snapshot.val(),
        newVoucher: { id: newVoucherRef.key!, ...newVoucherData },
      };

    } catch (error: any) {
        return rejectWithValue(error.message);
    }
  }
);


// --- LOYALTY SLICE ---
const loyaltySlice = createSlice({
  name: 'loyalty',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchLoyaltyData
      .addCase(fetchLoyaltyData.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchLoyaltyData.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.points = action.payload.points;
        state.vouchers = action.payload.vouchers;
      })
      .addCase(fetchLoyaltyData.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      })

      // redeemVoucher
      .addCase(redeemVoucher.pending, (state) => {
        // Bisa ditambahkan status spesifik untuk proses redeem jika perlu
      })
      .addCase(redeemVoucher.fulfilled, (state, action) => {
        state.points = action.payload.newPoints;
        state.vouchers.push(action.payload.newVoucher);
      })
      .addCase(redeemVoucher.rejected, (state, action) => {
        // state.error bisa di-set di sini untuk menampilkan pesan di UI
        console.error('Gagal menukar voucher:', action.payload);
      });
  },
});

export default loyaltySlice.reducer;
