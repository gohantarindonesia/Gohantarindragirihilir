
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { auth } from '../config/firebase'; // Konfigurasi Firebase
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';

// Thunk untuk proses sign-in asinkron
export const signIn = createAsyncThunk(
  'auth/signIn',
  async ({ email, password }: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      // Ekstrak dan kembalikan hanya data yang dapat diserialisasi
      return { uid: user.uid, email: user.email };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

// Thunk untuk proses sign-out
export const signOutUser = createAsyncThunk(
    'auth/signOut',
    async (_, { rejectWithValue }) => {
        try {
            await signOut(auth);
            return;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
)

interface AuthState {
  user: { uid: string; email: string | null } | null;
  isLoading: boolean;
  error: string | null | undefined;
}

const initialState: AuthState = {
  user: null,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<{ uid: string; email: string | null } | null>) => {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signIn.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(signIn.fulfilled, (state, action: PayloadAction<{ uid: string; email: string | null }>) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(signIn.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(signOutUser.fulfilled, (state) => {
          state.user = null;
      });
  },
});

export const { setUser } = authSlice.actions;

export default authSlice.reducer;
