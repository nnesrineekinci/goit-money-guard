import Logo from '../Logo/Logo.jsx';
import coins from '../../assets/coins.webp';
import dollars from '../../assets/dollars.webp';
import css from './AuthLayout.module.css';

// variant "coins" is used on the login page, "dollars" on the register page
export default function AuthLayout({ children, variant = 'coins' }) {
  const image = variant === 'dollars' ? dollars : coins;

  return (
    <main className={css.page}>
      <img className={`${css.decor} ${css.left}`} src={image} alt="" />
      <img className={`${css.decor} ${css.right}`} src={image} alt="" />
      <div className={css.card}>
        <Logo size="l" />
        {children}
      </div>
    </main>
  );
}
