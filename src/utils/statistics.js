import { CATEGORY_COLORS } from './constants.js';

// the same list is used by the chart and the table, so colors always match
export const getExpenseRows = (categoriesSummary = []) =>
  categoriesSummary
    .filter(({ type }) => type === 'EXPENSE')
    .map((category, index) => ({
      ...category,
      total: Math.abs(category.total),
      color: CATEGORY_COLORS[index % CATEGORY_COLORS.length],
    }));
