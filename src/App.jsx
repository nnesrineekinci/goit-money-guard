import { lazy, Suspense, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Loader from './components/Loader/Loader.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import RestrictedRoute from './components/RestrictedRoute.jsx';
import { refreshUser } from './redux/auth/operations.js';
import { selectIsRefreshing } from './redux/auth/selectors.js';

const RegistrationPage = lazy(() => import('./pages/RegistrationPage/RegistrationPage.jsx'));
const LoginPage = lazy(() => import('./pages/LoginPage/LoginPage.jsx'));
const DashboardPage = lazy(() => import('./pages/DashboardPage/DashboardPage.jsx'));
const HomeTab = lazy(() => import('./pages/HomeTab/HomeTab.jsx'));
const StatisticsTab = lazy(() => import('./pages/StatisticsTab/StatisticsTab.jsx'));
const CurrencyTab = lazy(() => import('./pages/CurrencyTab/CurrencyTab.jsx'));

export default function App() {
  const dispatch = useDispatch();
  const isRefreshing = useSelector(selectIsRefreshing);

  // a saved token is used to get the current user when the app starts
  useEffect(() => {
    dispatch(refreshUser());
  }, [dispatch]);

  if (isRefreshing) {
    return <Loader />;
  }

  return (
    <>
      <Suspense fallback={<Loader forced />}>
        <Routes>
          <Route
            path="/register"
            element={<RestrictedRoute redirectTo="/home" component={<RegistrationPage />} />}
          />
          <Route
            path="/login"
            element={<RestrictedRoute redirectTo="/home" component={<LoginPage />} />}
          />
          <Route
            path="/"
            element={<PrivateRoute redirectTo="/login" component={<DashboardPage />} />}
          >
            <Route index element={<Navigate to="/home" replace />} />
            <Route path="home" element={<HomeTab />} />
            <Route path="statistics" element={<StatisticsTab />} />
            <Route path="currency" element={<CurrencyTab />} />
          </Route>
          <Route path="/dashboard" element={<Navigate to="/home" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <Loader />
      <Toaster position="top-right" />
    </>
  );
}
