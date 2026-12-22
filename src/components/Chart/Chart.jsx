import { ArcElement, Chart as ChartJS, Tooltip } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { useSelector } from 'react-redux';
import { selectTotalBalance } from '../../redux/finance/selectors.js';
import { selectSummary } from '../../redux/statistics/selectors.js';
import { formatMoney } from '../../utils/format.js';
import { getExpenseRows } from '../../utils/statistics.js';
import css from './Chart.module.css';

ChartJS.register(ArcElement, Tooltip);

// Doughnut chart of all expenses for the selected period
export default function Chart() {
  const summary = useSelector(selectSummary);
  const totalBalance = useSelector(selectTotalBalance);
  const rows = getExpenseRows(summary.categoriesSummary);
  const hasData = rows.length > 0;

  const data = {
    labels: hasData ? rows.map(({ name }) => name) : ['No expenses'],
    datasets: [
      {
        data: hasData ? rows.map(({ total }) => total) : [1],
        backgroundColor: hasData ? rows.map(({ color }) => color) : ['rgba(255,255,255,0.2)'],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    cutout: '70%',
    plugins: { legend: { display: false }, tooltip: { enabled: hasData } },
  };

  return (
    <div className={css.wrapper}>
      <Doughnut data={data} options={options} />
      <p className={css.center}>₴ {formatMoney(totalBalance)}</p>
    </div>
  );
}
