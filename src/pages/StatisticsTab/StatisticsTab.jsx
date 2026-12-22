import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import Chart from '../../components/Chart/Chart.jsx';
import StatisticsDashboard from '../../components/StatisticsDashboard/StatisticsDashboard.jsx';
import StatisticsTable from '../../components/StatisticsTable/StatisticsTable.jsx';
import { fetchSummary } from '../../redux/statistics/operations.js';
import css from './StatisticsTab.module.css';

export default function StatisticsTab() {
  const dispatch = useDispatch();

  // statistics of the current month
  useEffect(() => {
    const now = new Date();
    dispatch(fetchSummary({ month: now.getMonth() + 1, year: now.getFullYear() }));
  }, [dispatch]);

  return (
    <section className={css.section}>
      <h2 className={css.title}>Statistics</h2>
      <div className={css.layout}>
        <Chart />
        <div className={css.details}>
          <StatisticsDashboard />
          <StatisticsTable />
        </div>
      </div>
    </section>
  );
}
