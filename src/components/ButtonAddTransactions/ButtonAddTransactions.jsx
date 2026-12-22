import css from './ButtonAddTransactions.module.css';

export default function ButtonAddTransactions({ onClick }) {
  return (
    <button className={css.button} type="button" onClick={onClick} aria-label="Add transaction">
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
        <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </button>
  );
}
