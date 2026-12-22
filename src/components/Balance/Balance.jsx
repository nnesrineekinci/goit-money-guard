import { useSelector } from 'react-redux';
import { selectTotalBalance } from '../../redux/finance/selectors.js';
import { formatMoney } from '../../utils/format.js';
import css from './Balance.module.css';

// Subscribes to finance.totalBalance, so it changes without a page reload
export default function Balance() {
  const totalBalance = useSelector(selectTotalBalance);

  return (
    <section className={css.balance}>
      <h2 className={css.title}>Your balance</h2>
      <p className={css.amount}>
        <span className={css.symbol}>₴</span> {formatMoney(totalBalance)}
      </p>
    </section>
  );
}
