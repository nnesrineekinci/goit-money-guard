import * as yup from 'yup';

const email = yup
  .string()
  .trim()
  .email('Enter a valid email')
  .required('Email is required');

const password = yup
  .string()
  .min(6, 'Password must be at least 6 characters')
  .max(12, 'Password must be at most 12 characters')
  .required('Password is required');

export const loginSchema = yup.object({ email, password });

export const registerSchema = yup.object({
  username: yup
    .string()
    .trim()
    .min(1)
    .max(12, 'Name must be at most 12 characters')
    .required('Name is required'),
  email,
  password,
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Confirm your password'),
});

export const addTransactionSchema = yup.object({
  type: yup.string().oneOf(['INCOME', 'EXPENSE']).required(),
  categoryId: yup.string().when('type', {
    is: 'EXPENSE',
    then: (schema) => schema.required('Select a category'),
    otherwise: (schema) => schema.notRequired(),
  }),
  amount: yup
    .number()
    .typeError('Enter the sum')
    .positive('Sum must be more than 0')
    .required('Sum is required'),
  transactionDate: yup
    .date()
    .typeError('Select a date')
    .required('Date is required'),
  comment: yup.string().trim().required('Comment is required'),
});

export const editTransactionSchema = yup.object({
  amount: yup
    .number()
    .typeError('Enter the sum')
    .positive('Sum must be more than 0')
    .required('Sum is required'),
  transactionDate: yup
    .date()
    .typeError('Select a date')
    .required('Date is required'),
  comment: yup.string().trim().required('Comment is required'),
});
