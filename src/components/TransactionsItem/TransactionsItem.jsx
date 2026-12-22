import { useDispatch } from 'react-redux';
import { deleteTransaction } from '../../redux/finance/operations.js';
import { formatDate, formatMoney } from '../../utils/format.js';
import css from './TransactionsItem.module.css';

export default function TransactionsItem({ transaction, categoryName, isMobile, onEdit }) {
  const dispatch = useDispatch();
  const { id, transactionDate, type, comment, amount } = transaction;
  const isIncome = type === 'INCOME';
  const typeSymbol = isIncome ? '+' : '-';
  const typeClass = isIncome ? css.income : css.expense;

  const actions = (
    <div className={css.actions}>
      <button className={css.edit} type="button" onClick={() => onEdit(transaction)} aria-label="Edit">
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path d="M2 14l1-4 8-8 3 3-8 8-4 1z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
        {isMobile && <span>Edit</span>}
      </button>
      <button className={css.delete} type="button" onClick={() => dispatch(deleteTransaction(id))}>
        Delete
      </button>
    </div>
  );

  if (isMobile) {
    return (
      <li className={`${css.card} ${isIncome ? css.cardIncome : css.cardExpense}`}>
        <dl className={css.list}>
          <div><dt>Date</dt><dd>{formatDate(transactionDate)}</dd></div>
          <div><dt>Type</dt><dd>{typeSymbol}</dd></div>
          <div><dt>Category</dt><dd>{categoryName}</dd></div>
          <div><dt>Comment</dt><dd>{comment}</dd></div>
          <div><dt>Sum</dt><dd className={typeClass}>{formatMoney(Math.abs(amount))}</dd></div>
        </dl>
        {actions}
      </li>
    );
  }

  return (
    <tr className={css.row}>
      <td>{formatDate(transactionDate)}</td>
      <td className={css.center}>{typeSymbol}</td>
      <td>{categoryName}</td>
      <td className={css.comment}>{comment}</td>
      <td className={`${css.sum} ${typeClass}`}>{formatMoney(Math.abs(amount))}</td>
      <td>{actions}</td>
    </tr>
  );
}
