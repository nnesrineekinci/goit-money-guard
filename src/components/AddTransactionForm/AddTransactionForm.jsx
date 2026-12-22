import { yupResolver } from '@hookform/resolvers/yup';
import DatePicker from 'react-datepicker';
import { Controller, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import 'react-datepicker/dist/react-datepicker.css';
import { addTransaction } from '../../redux/finance/operations.js';
import { selectCategories } from '../../redux/finance/selectors.js';
import { toApiAmount, toApiDate } from '../../utils/format.js';
import { addTransactionSchema } from '../../utils/validation.js';
import css from './AddTransactionForm.module.css';

export default function AddTransactionForm({ onClose }) {
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);
  const expenseCategories = categories.filter(({ type }) => type === 'EXPENSE');
  const incomeCategoryId = categories.find(({ type }) => type === 'INCOME')?.id;

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(addTransactionSchema),
    defaultValues: {
      type: 'EXPENSE',
      categoryId: '',
      amount: '',
      transactionDate: new Date(),
      comment: '',
    },
  });

  const type = watch('type');
  const isExpense = type === 'EXPENSE';

  const onSubmit = async (values) => {
    const payload = {
      type: values.type,
      categoryId: isExpense ? values.categoryId : incomeCategoryId,
      amount: toApiAmount(values.type, values.amount),
      transactionDate: toApiDate(values.transactionDate),
      comment: values.comment,
    };
    // On success the modal closes. On a backend error the toast is shown by the
    // operation and the modal stays open with the entered data.
    const result = await dispatch(addTransaction(payload));
    if (addTransaction.fulfilled.match(result)) onClose();
  };

  const toggleType = () => {
    setValue('type', isExpense ? 'INCOME' : 'EXPENSE');
    setValue('categoryId', '');
  };

  return (
    <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={css.switch}>
        <span className={!isExpense ? css.activeIncome : css.label}>Income</span>
        <button
          className={css.toggle}
          type="button"
          role="switch"
          aria-checked={isExpense}
          aria-label="Transaction type"
          onClick={toggleType}
        >
          <span className={`${css.knob} ${isExpense ? css.knobExpense : css.knobIncome}`}>
            {isExpense ? '-' : '+'}
          </span>
        </button>
        <span className={isExpense ? css.activeExpense : css.label}>Expense</span>
      </div>

      {isExpense && (
        <div className={css.field}>
          <select className={css.input} {...register('categoryId')}>
            <option value="">Select a category</option>
            {expenseCategories.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
          {errors.categoryId && <span className={css.error}>{errors.categoryId.message}</span>}
        </div>
      )}

      <div className={css.row}>
        <div className={css.field}>
          <input
            className={css.input}
            type="number"
            step="0.01"
            placeholder="0.00"
            {...register('amount')}
          />
          {errors.amount && <span className={css.error}>{errors.amount.message}</span>}
        </div>
        <div className={css.field}>
          <Controller
            control={control}
            name="transactionDate"
            render={({ field }) => (
              <DatePicker
                className={css.input}
                selected={field.value}
                onChange={field.onChange}
                dateFormat="dd.MM.yyyy"
                maxDate={new Date()}
              />
            )}
          />
          {errors.transactionDate && <span className={css.error}>{errors.transactionDate.message}</span>}
        </div>
      </div>

      <div className={css.field}>
        <input className={css.input} placeholder="Comment" {...register('comment')} />
        {errors.comment && <span className={css.error}>{errors.comment.message}</span>}
      </div>

      <div className={css.actions}>
        <button className={css.primary} type="submit">
          Add
        </button>
        <button className={css.secondary} type="button" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  );
}
