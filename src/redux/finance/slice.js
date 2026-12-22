import { createSlice, isAnyOf } from '@reduxjs/toolkit';
import { logIn, logOut, refreshUser, register } from '../auth/operations.js';
import { fetchCategories, fetchTransactions } from './operations.js';

const initialState = {
  transactions: [],
  categories: [],
  totalBalance: 0,
};

const financeSlice = createSlice({
  name: 'finance',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.transactions = action.payload;
      })
      .addCase(refreshUser.fulfilled, (state, action) => {
        state.totalBalance = action.payload.balance;
      })
      .addMatcher(isAnyOf(register.fulfilled, logIn.fulfilled), (state, action) => {
        state.totalBalance = action.payload.user.balance;
      })
      .addMatcher(isAnyOf(logOut.fulfilled, logOut.rejected), () => initialState);
  },
});

export const financeReducer = financeSlice.reducer;
