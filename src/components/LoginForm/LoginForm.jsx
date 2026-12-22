import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { logIn } from '../../redux/auth/operations.js';
import { loginSchema } from '../../utils/validation.js';
import FormField from '../FormField/FormField.jsx';
import css from '../RegistrationForm/AuthForm.module.css';

export default function LoginForm() {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(loginSchema), mode: 'onTouched' });

  // invalid values never reach the backend: handleSubmit only calls onSubmit when valid.
  // A backend error is shown as a toast by the logIn operation.
  const onSubmit = (values) => {
    dispatch(logIn(values));
  };

  return (
    <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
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
        autoComplete="current-password"
        registration={register('password')}
        error={errors.password}
      />
      <div className={css.actions}>
        <button className={css.primary} type="submit">
          Log in
        </button>
        <Link className={css.secondary} to="/register">
          Register
        </Link>
      </div>
    </form>
  );
}
