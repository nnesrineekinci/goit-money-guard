import { createSlice, isAnyOf } from '@reduxjs/toolkit';
import { logOut } from '../auth/operations.js';
import { fetchSummary } from './operations.js';

const now = new Date();

const initialState = {
  summary: {
    categoriesSummary: [],
    incomeSummary: 0,
    expenseSummary: 0,
    periodTotal: 0,
    year: now.getFullYear(),
    month: now.getMonth() + 1,
  },
};

const statisticsSlice = createSlice({
  name: 'statistics',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchSummary.fulfilled, (state, action) => {
        state.summary = action.payload;
      })
      .addMatcher(isAnyOf(logOut.fulfilled, logOut.rejected), () => initialState);
  },
});

export const statisticsReducer = statisticsSlice.reducer;
