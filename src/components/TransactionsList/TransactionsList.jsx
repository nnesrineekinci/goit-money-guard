import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useIsMobile } from '../../hooks.js';
import { selectCategories, selectSortedTransactions } from '../../redux/finance/selectors.js';
import TransactionsItem from '../TransactionsItem/TransactionsItem.jsx';
import css from './TransactionsList.module.css';

export default function TransactionsList({ onEdit }) {
  const isMobile = useIsMobile();
  const transactions = useSelector(selectSortedTransactions);
  const categories = useSelector(selectCategories);

  const categoryNames = useMemo(
    () => Object.fromEntries(categories.map(({ id, name }) => [id, name])),
    [categories],
  );

  if (transactions.length === 0) {
    return <p className={css.placeholder}>You have no transactions yet. Add the first one with the + button.</p>;
  }

  const items = transactions.map((transaction) => (
    <TransactionsItem
      key={transaction.id}
      transaction={transaction}
      categoryName={categoryNames[transaction.categoryId] ?? '-'}
      isMobile={isMobile}
      onEdit={onEdit}
    />
  ));

  if (isMobile) {
    return <ul className={css.cards}>{items}</ul>;
  }

  return (
    <div className={css.scroll}>
      <table className={css.table}>
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Category</th>
            <th>Comment</th>
            <th className={css.right}>Sum</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>{items}</tbody>
      </table>
    </div>
  );
}
