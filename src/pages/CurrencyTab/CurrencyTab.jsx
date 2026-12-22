import { Navigate } from 'react-router-dom';
import Currency from '../../components/Currency/Currency.jsx';
import { useIsMobile } from '../../hooks.js';

// The currency tab exists only for mobile devices
export default function CurrencyTab() {
  const isMobile = useIsMobile();
  if (!isMobile) return <Navigate to="/home" replace />;
  return <Currency />;
}
