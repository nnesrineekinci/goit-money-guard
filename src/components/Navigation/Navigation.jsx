import { NavLink } from 'react-router-dom';
import { useIsMobile } from '../../hooks.js';
import css from './Navigation.module.css';

const getClass = ({ isActive }) => `${css.link} ${isActive ? css.active : ''}`;

export default function Navigation() {
  const isMobile = useIsMobile();

  return (
    <nav className={css.nav}>
      <NavLink to="/home" className={getClass}>
        <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
          <path d="M2 8l7-6 7 6v8H11v-5H7v5H2z" fill="currentColor" />
        </svg>
        <span className={css.text}>Home</span>
      </NavLink>
      <NavLink to="/statistics" className={getClass}>
        <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
          <path d="M9 2a7 7 0 1 0 7 7H9z M11 1.5V7h5.5A7 7 0 0 0 11 1.5z" fill="currentColor" />
        </svg>
        <span className={css.text}>Statistics</span>
      </NavLink>
      {isMobile && (
        <NavLink to="/currency" className={getClass}>
          <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
            <path
              d="M9 2a7 7 0 1 0 0 14A7 7 0 0 0 9 2zm.8 10.5V13H8.4v-.5c-.9-.1-1.6-.5-1.9-1l.9-.7c.3.4.8.7 1.5.7.6 0 1-.3 1-.7s-.3-.6-1.1-.8c-1.1-.3-1.8-.7-1.8-1.6 0-.7.6-1.3 1.5-1.4V6H9.6v.5c.7.1 1.2.4 1.5.9l-.9.7c-.3-.4-.7-.6-1.2-.6-.6 0-.9.3-.9.6 0 .4.3.6 1.1.8 1.1.3 1.8.7 1.8 1.6 0 .8-.6 1.4-1.6 1.5z"
              fill="currentColor"
            />
          </svg>
          <span className={css.text}>Currency</span>
        </NavLink>
      )}
    </nav>
  );
}
