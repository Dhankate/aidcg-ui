import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Role } from '@shared/constants/roles';
import { User } from '@shared/types/userTypes';

interface AuthState {
  user: User | null;
  role: Role;
}

const initialState: AuthState = {
  user: null,
  role: Role.VIEWER,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth(state, action: PayloadAction<AuthState>) {
      state.user = action.payload.user;
      state.role = action.payload.role;
    },
    logout(state) {
      state.user = null;
      state.role = Role.VIEWER;
    },
  },
});

export const { setAuth, logout } = authSlice.actions;
export default authSlice.reducer;
