import { createAsyncThunk } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import { api, getErrorMessage } from '../../services/api.js';

// Statistics of the logged in user for a month (the current one by default)
export const fetchSummary = createAsyncThunk(
  'statistics/fetchSummary',
  async ({ month, year } = {}, thunkAPI) => {
    try {
      const { data } = await api.get('/transactions-summary', {
        params: { month, year },
      });
      return data;
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);
