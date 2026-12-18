

import { createSlice } from '@reduxjs/toolkit';

import type { AuthState } from './authTypes';

import {setAccessToken} from '../../services/tokenStore';
 
import { loginUser, registerUser, loadCurrentUser ,logoutUser,  loginWithGoogle} from './authThunks';

import type { PayloadAction } from '@reduxjs/toolkit';

import type {User} from './authTypes';


const  initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  loading: false,
  error: null,
  refreshToken: null,
  accessToken: null,
};

const authSlice = createSlice({ 
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
    sessionExpired(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
      setAccessToken(null);
    },
  },
 extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        loginUser.fulfilled,
        (state, action: PayloadAction<User>) => {
          state.user = action.payload;
          state.isAuthenticated = true;
          state.loading = false;
        }
      )
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Login failed";
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Registration failed";
      })
      .addCase(loadCurrentUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        loadCurrentUser.fulfilled,
        (state, action: PayloadAction<User>) => {
          state.user = action.payload;
          state.isAuthenticated = true;
          state.loading = false;
        }
      )
      .addCase(loadCurrentUser.rejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.loading = false;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.loading = false;
      })
      .addCase(logoutUser.rejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.loading = false;
      })
      .addCase(loginWithGoogle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
     
      // .addCase(loginWithGoogle.rejected, (state, action) => {
      //   state.loading = false;
      //   state.error = action.error.message ?? "Google login failed";
      // })
      .addCase(loginWithGoogle.rejected, (state, action) => {
        state.loading = false;
        state.error =
          (action.payload as string) ??
          action.error.message ??
          "Google login failed";
      })
       .addCase(loginWithGoogle.fulfilled, (state, action: PayloadAction<User>) => {
          state.user = action.payload;
          state.isAuthenticated = true;
          state.loading = false;
        }
      )
  },
});

export const {clearAuthError, sessionExpired} = authSlice.actions;

export default authSlice.reducer;