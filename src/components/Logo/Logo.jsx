import logo from '../../assets/logo.svg';
import css from './Logo.module.css';

// size "l" is the big vertical logo of the login and register pages
export default function Logo({ size = 'm' }) {
  return (
    <div className={`${css.logo} ${css[size]}`}>
      <img className={css.icon} src={logo} alt="" width="28" height="35" />
      <span className={css.title}>Money Guard</span>
    </div>
  );
}
