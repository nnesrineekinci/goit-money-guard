import { createSlice, isAnyOf } from '@reduxjs/toolkit';
import { logIn, logOut, refreshUser, register } from './operations.js';

const initialState = {
  user: { username: null, email: null, balance: 0 },
  token: null,
  isLoggedIn: false,
  isRefreshing: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(refreshUser.pending, (state) => {
        state.isRefreshing = true;
      })
      .addCase(refreshUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isLoggedIn = true;
        state.isRefreshing = false;
      })
      .addCase(refreshUser.rejected, (state, action) => {
        state.isRefreshing = false;
        // an invalid or expired token: drop it
        if (action.payload && action.payload !== 'Unable to fetch user') {
          state.token = null;
          state.isLoggedIn = false;
        }
      })
      .addMatcher(isAnyOf(register.fulfilled, logIn.fulfilled), (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isLoggedIn = true;
      })
      // whatever the backend answers, the user is logged out on the client
      .addMatcher(isAnyOf(logOut.fulfilled, logOut.rejected), () => initialState);
  },
});

export const authReducer = authSlice.reducer;
