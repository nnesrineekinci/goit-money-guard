import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import toast from 'react-hot-toast';
import {
  CURRENCY_CACHE_KEY,
  CURRENCY_CACHE_TIME_MS,
} from '../../utils/constants.js';

const MONOBANK_URL =
  import.meta.env.VITE_MONOBANK_URL ?? 'https://api.monobank.ua/bank/currency';

const CODES = { USD: 840, EUR: 978 };
const UAH = 980;

const readCache = () => {
  try {
    return JSON.parse(localStorage.getItem(CURRENCY_CACHE_KEY));
  } catch {
    return null;
  }
};

const pickRates = (list) =>
  Object.entries(CODES).map(([name, code]) => {
    const item = list.find(
      (rate) => rate.currencyCodeA === code && rate.currencyCodeB === UAH,
    );
    return { name, buy: item?.rateBuy ?? null, sell: item?.rateSell ?? null };
  });

// Takes the rates from localStorage if the last request was less than an hour
// ago, otherwise asks Monobank and saves the answer with the current time.
export const fetchCurrency = createAsyncThunk(
  'currency/fetchCurrency',
  async (_, thunkAPI) => {
    const cache = readCache();
    if (cache && Date.now() - cache.time < CURRENCY_CACHE_TIME_MS) {
      return cache.rates;
    }
    try {
      const { data } = await axios.get(MONOBANK_URL);
      const rates = pickRates(data);
      localStorage.setItem(
        CURRENCY_CACHE_KEY,
        JSON.stringify({ time: Date.now(), rates }),
      );
      return rates;
    } catch (error) {
      // Monobank allows 1 request per minute; show the old rates if we have them
      if (cache) return cache.rates;
      toast.error('Could not load the currency rates');
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
