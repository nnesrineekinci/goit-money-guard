import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrency } from '../../redux/currency/operations.js';
import { selectRates } from '../../redux/currency/selectors.js';
import css from './Currency.module.css';

const show = (value) => (value == null ? '-' : Number(value).toFixed(2));

export default function Currency() {
  const dispatch = useDispatch();
  const rates = useSelector(selectRates);

  useEffect(() => {
    dispatch(fetchCurrency());
  }, [dispatch]);

  return (
    <section className={css.currency}>
      <table className={css.table}>
        <thead>
          <tr>
            <th>Currency</th>
            <th>Purchase</th>
            <th>Sale</th>
          </tr>
        </thead>
        <tbody>
          {rates.map(({ name, buy, sell }) => (
            <tr key={name}>
              <td>{name}</td>
              <td>{show(buy)}</td>
              <td>{show(sell)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <svg className={css.wave} viewBox="0 0 330 120" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="waveFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9e6bff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#4a2a8f" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          d="M0 90 C30 70 50 100 80 80 S130 30 165 60 S220 100 250 70 S300 20 330 40 V120 H0 Z"
          fill="url(#waveFill)"
        />
        <path
          d="M0 90 C30 70 50 100 80 80 S130 30 165 60 S220 100 250 70 S300 20 330 40"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.8"
          strokeWidth="1.5"
        />
      </svg>
    </section>
  );
}
