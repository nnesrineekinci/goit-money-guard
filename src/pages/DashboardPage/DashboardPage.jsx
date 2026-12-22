import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Outlet, useLocation } from 'react-router-dom';
import Balance from '../../components/Balance/Balance.jsx';
import Currency from '../../components/Currency/Currency.jsx';
import Header from '../../components/Header/Header.jsx';
import Navigation from '../../components/Navigation/Navigation.jsx';
import { useIsMobile } from '../../hooks.js';
import { fetchCategories, fetchTransactions } from '../../redux/finance/operations.js';
import css from './DashboardPage.module.css';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const isMobile = useIsMobile();
  const { pathname } = useLocation();

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchTransactions());
  }, [dispatch]);

  // on mobile the balance is only on the home tab and the currency has its own tab
  const showBalance = !isMobile || pathname === '/home';
  const showCurrency = !isMobile;

  return (
    <>
      <Header />
      <div className={css.layout}>
        <aside className={css.sidebar}>
          <Navigation />
          {showBalance && <Balance />}
          {showCurrency && <Currency />}
        </aside>
        <main className={css.content}>
          <Outlet />
        </main>
      </div>
    </>
  );
}
