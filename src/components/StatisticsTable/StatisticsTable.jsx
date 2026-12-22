import { useSelector } from 'react-redux';
import { selectSummary } from '../../redux/statistics/selectors.js';
import { formatMoney } from '../../utils/format.js';
import { getExpenseRows } from '../../utils/statistics.js';
import css from './StatisticsTable.module.css';

// List of expense categories and the totals of the period
export default function StatisticsTable() {
  const { categoriesSummary, expenseSummary, incomeSummary } = useSelector(selectSummary);
  const rows = getExpenseRows(categoriesSummary);

  return (
    <div className={css.table}>
      <div className={css.header}>
        <span>Category</span>
        <span>Sum</span>
      </div>
      <ul className={css.list}>
        {rows.map(({ name, total, color }) => (
          <li key={name} className={css.row}>
            <span className={css.name}>
              <span className={css.color} style={{ backgroundColor: color }} />
              {name}
            </span>
            <span>{formatMoney(total)}</span>
          </li>
        ))}
      </ul>
      <p className={css.total}>
        <span>Expenses:</span>
        <span className={css.expenses}>{formatMoney(Math.abs(expenseSummary))}</span>
      </p>
      <p className={css.total}>
        <span>Income:</span>
        <span className={css.income}>{formatMoney(incomeSummary)}</span>
      </p>
    </div>
  );
}
