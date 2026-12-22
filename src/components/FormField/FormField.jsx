import css from './FormField.module.css';

const ICONS = {
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-3.3 0-8 1.7-8 5v1h16v-1c0-3.3-4.7-5-8-5z',
  email: 'M3 6h18v12H3zm0 0l9 7 9-7',
  lock: 'M7 11V8a5 5 0 0 1 10 0v3m-11 0h12v9H6z',
};

// Text input with an icon and an error message (react-hook-form `register`)
export default function FormField({
  type = 'text',
  placeholder,
  error,
  registration,
  autoComplete,
  icon,
}) {
  return (
    <label className={css.field}>
      <span className={css.wrapper}>
        {icon && (
          <svg className={css.icon} viewBox="0 0 24 24" aria-hidden="true">
            <path
              d={ICONS[icon]}
              fill={icon === 'user' ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        )}
        <input
          className={`${css.input} ${error ? css.invalid : ''}`}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          {...registration}
        />
      </span>
      {error && <span className={css.error}>{error.message}</span>}
    </label>
  );
}
