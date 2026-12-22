import { yupResolver } from '@hookform/resolvers/yup';
import DatePicker from 'react-datepicker';
import { Controller, useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import 'react-datepicker/dist/react-datepicker.css';
import { updateTransaction } from '../../redux/finance/operations.js';
import { toApiAmount, toApiDate } from '../../utils/format.js';
import { editTransactionSchema } from '../../utils/validation.js';
import css from '../AddTransactionForm/AddTransactionForm.module.css';

export default function EditTransactionForm({ transaction, onClose }) {
  const dispatch = useDispatch();
  const { id, type, categoryId, amount, transactionDate, comment } = transaction;
  const isIncome = type === 'INCOME';

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(editTransactionSchema),
    defaultValues: {
      amount: Math.abs(amount),
      transactionDate: new Date(transactionDate),
      comment,
    },
  });

  // On success the modal closes. On a backend error the toast is shown by the
  // operation and the modal stays open with the data filled in.
  const onSubmit = async (values) => {
    const changes = {
      type,
      categoryId,
      amount: toApiAmount(type, values.amount),
      transactionDate: toApiDate(values.transactionDate),
      comment: values.comment,
    };
    const result = await dispatch(updateTransaction({ id, changes }));
    if (updateTransaction.fulfilled.match(result)) onClose();
  };

  return (
    <form className={css.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <p className={isIncome ? css.activeIncome : css.activeExpense} style={{ textAlign: 'center' }}>
        {isIncome ? 'Income' : 'Expense'}
      </p>

      <div className={css.row}>
        <div className={css.field}>
          <input className={css.input} type="number" step="0.01" placeholder="0.00" {...register('amount')} />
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
          Save
        </button>
        <button className={css.secondary} type="button" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  );
}
