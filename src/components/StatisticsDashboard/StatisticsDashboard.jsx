import { useDispatch, useSelector } from 'react-redux';
import { fetchSummary } from '../../redux/statistics/operations.js';
import { selectSummary } from '../../redux/statistics/selectors.js';
import { MONTHS } from '../../utils/format.js';
import css from './StatisticsDashboard.module.css';

const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 6 }, (_, i) => currentYear - i);

// Two selects: when the month or the year changes, new statistics are requested
export default function StatisticsDashboard() {
  const dispatch = useDispatch();
  const { month, year } = useSelector(selectSummary);

  const onChange = (event) => {
    const { name, value } = event.target;
    dispatch(fetchSummary({ month, year, [name]: Number(value) }));
  };

  return (
    <div className={css.dashboard}>
      <select className={css.select} name="month" value={month} onChange={onChange} aria-label="Month">
        {MONTHS.map((name, index) => (
          <option key={name} value={index + 1}>
            {name}
          </option>
        ))}
      </select>
      <select className={css.select} name="year" value={year} onChange={onChange} aria-label="Year">
        {YEARS.map((value) => (
          <option key={value} value={value}>
            {value}
          </option>
        ))}
      </select>
    </div>
  );
}
