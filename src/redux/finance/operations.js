import { createAsyncThunk } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import { api, getErrorMessage } from '../../services/api.js';
import { refreshUser } from '../auth/operations.js';

const fail = (error, thunkAPI) => {
  const message = getErrorMessage(error);
  toast.error(message);
  return thunkAPI.rejectWithValue(message);
};

export const fetchCategories = createAsyncThunk(
  'finance/fetchCategories',
  async (_, thunkAPI) => {
    try {
      const { data } = await api.get('/transaction-categories');
      return data;
    } catch (error) {
      return fail(error, thunkAPI);
    }
  },
);

// Gets the transactions of the logged in user
export const fetchTransactions = createAsyncThunk(
  'finance/fetchTransactions',
  async (_, thunkAPI) => {
    try {
      const { data } = await api.get('/transactions');
      return data;
    } catch (error) {
      return fail(error, thunkAPI);
    }
  },
);

// After every change we reload the list and the balance, no page reload needed
const reloadFinance = (thunkAPI) => {
  thunkAPI.dispatch(refreshUser());
  thunkAPI.dispatch(fetchTransactions());
};

export const addTransaction = createAsyncThunk(
  'finance/addTransaction',
  async (transaction, thunkAPI) => {
    try {
      const { data } = await api.post('/transactions', transaction);
      reloadFinance(thunkAPI);
      return data;
    } catch (error) {
      return fail(error, thunkAPI);
    }
  },
);

export const updateTransaction = createAsyncThunk(
  'finance/updateTransaction',
  async ({ id, changes }, thunkAPI) => {
    try {
      const { data } = await api.patch(`/transactions/${id}`, changes);
      reloadFinance(thunkAPI);
      return data;
    } catch (error) {
      return fail(error, thunkAPI);
    }
  },
);

export const deleteTransaction = createAsyncThunk(
  'finance/deleteTransaction',
  async (id, thunkAPI) => {
    try {
      await api.delete(`/transactions/${id}`);
      reloadFinance(thunkAPI);
      return id;
    } catch (error) {
      return fail(error, thunkAPI);
    }
  },
);
