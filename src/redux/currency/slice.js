import { createSlice } from '@reduxjs/toolkit';
import { fetchCurrency } from './operations.js';

const currencySlice = createSlice({
  name: 'currency',
  initialState: { rates: [] },
  extraReducers: (builder) => {
    builder.addCase(fetchCurrency.fulfilled, (state, action) => {
      state.rates = action.payload;
    });
  },
});

export const currencyReducer = currencySlice.reducer;
