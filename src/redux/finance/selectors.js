import { createSelector } from '@reduxjs/toolkit';

export const selectTransactions = (state) => state.finance.transactions;
export const selectCategories = (state) => state.finance.categories;
export const selectTotalBalance = (state) => state.finance.totalBalance;

// newest first
export const selectSortedTransactions = createSelector(
  [selectTransactions],
  (transactions) =>
    [...transactions].sort(
      (a, b) => new Date(b.transactionDate) - new Date(a.transactionDate),
    ),
);
