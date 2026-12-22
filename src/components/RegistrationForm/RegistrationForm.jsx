import { yupResolver } from '@hookform/resolvers/yup';
import { lazy, Suspense } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { register as registerUser } from '../../redux/auth/operations.js';
import { registerSchema } from '../../utils/validation.js';
import FormField from '../FormField/FormField.jsx';
import css from './AuthForm.module.css';

// the password bar library is big, so it is loaded only when it is needed
// (it is a CommonJS package, so its default export may be wrapped once more)
const PasswordStrengthBar = lazy(() =>
  import('react-password-strength-bar-with-style-item').then((module) => ({
    default: module.default?.default ?? module.default,
  })),
);

export default function RegistrationForm() {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ resolver: yupResolver(registerSchema), mode: 'onTouched' });

  const password = watch('password', '');
  const confirmPassword = watch('confirmPassword', '');

  // the bar fills up only when confirm password is filled and equals password
  const barValue = confirmPassword && confirmPassword === password ? password : '';

  // Only valid values get here. On success the user is logged in automatically
  // (the token is saved) and RestrictedRoute sends him to the dashboard.
  const onSubmit = ({ username, email, password: pass }) => {
    dispatch(registerUser({ username, email, password: pass }));
  };

  return (
    <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <FormField
        placeholder="Name"
        icon="user"
        autoComplete="username"
        registration={register('username')}
        error={errors.username}
      />
      <FormField
        type="email"
        placeholder="E-mail"
        icon="email"
        autoComplete="email"
        registration={register('email')}
        error={errors.email}
      />
      <FormField
        type="password"
        placeholder="Password"
        icon="lock"
        autoComplete="new-password"
        registration={register('password')}
        error={errors.password}
      />
      <div>
        <FormField
          type="password"
          placeholder="Confirm password"
          icon="lock"
          autoComplete="new-password"
          registration={register('confirmPassword')}
          error={errors.confirmPassword}
        />
        {confirmPassword && (
          <Suspense fallback={null}>
            <PasswordStrengthBar
              password={barValue}
              minLength={6}
              scoreWords={[]}
              shortScoreWord=""
              barColors={['#4a56e2', '#ff868d', '#ffb627', '#24cca7', '#24cca7']}
            />
          </Suspense>
        )}
      </div>
      <div className={css.actions}>
        <button className={css.primary} type="submit">
          Register
        </button>
        <Link className={css.secondary} to="/login">
          Log in
        </Link>
      </div>
    </form>
  );
}
