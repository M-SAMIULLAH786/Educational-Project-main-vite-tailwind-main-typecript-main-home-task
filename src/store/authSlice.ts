import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { authService, LoginRequest, AuthUser } from '@/services/authService';

interface AuthState {
    user: AuthUser | null;
    token: string | null;
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}

const storedUser = authService.getStoredUser();
const storedToken = authService.getToken();

const initialState: AuthState = {
    user: storedUser,
    token: storedToken,
    status: 'idle',
    error: null
};

export const loginThunk = createAsyncThunk(
    'auth/login',
    async (payload: LoginRequest, { rejectWithValue }) => {
        try {
            const { user, token } = await authService.login(payload);
            return { user, token };
        } catch (e: any) {
            return rejectWithValue(e.message || 'Login failed');
        }
    }
);

export const logoutThunk = createAsyncThunk('auth/logout', async () => {
    authService.logout();
    return true;
});

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        hydrateFromStorage(state) {
            state.user = authService.getStoredUser();
            state.token = authService.getToken();
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginThunk.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(
                loginThunk.fulfilled,
                (state, action: PayloadAction<{ user: AuthUser; token: string }>) => {
                    state.status = 'succeeded';
                    state.user = action.payload.user;
                    state.token = action.payload.token;
                }
            )
            .addCase(loginThunk.rejected, (state, action) => {
                state.status = 'failed';
                state.error = (action.payload as string) || 'Login failed';
            })
            .addCase(logoutThunk.fulfilled, (state) => {
                state.user = null;
                state.token = null;
                state.status = 'idle';
                state.error = null;
            });
    }
});

export const { hydrateFromStorage } = authSlice.actions;
export default authSlice.reducer;