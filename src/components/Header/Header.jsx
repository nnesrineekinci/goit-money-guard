import { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectUser } from '../../redux/auth/selectors.js';
import { getUsername } from '../../utils/format.js';
import Logo from '../Logo/Logo.jsx';
import ModalLogout from '../ModalLogout/ModalLogout.jsx';
import css from './Header.module.css';

export default function Header() {
  const user = useSelector(selectUser);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  // the user name is the part of the email before @
  const username = getUsername(user.email ?? '');

  return (
    <header className={css.header}>
      <div className={css.container}>
        <Logo />
        <div className={css.user}>
          <span className={css.name}>{username}</span>
          <button className={css.exit} type="button" onClick={() => setIsLogoutOpen(true)}>
            <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
              <path
                d="M7 2H3a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h4M12 5l4 4-4 4M16 9H7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className={css.exitText}>Exit</span>
          </button>
        </div>
      </div>
      {isLogoutOpen && <ModalLogout onClose={() => setIsLogoutOpen(false)} />}
    </header>
  );
}
