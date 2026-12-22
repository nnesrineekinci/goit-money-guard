import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'https://wallet.b.goit.study/api',
});

export const setAuthHeader = (token) => {
  api.defaults.headers.common.Authorization = `Bearer ${token}`;
};

export const clearAuthHeader = () => {
  delete api.defaults.headers.common.Authorization;
};

export const getErrorMessage = (error) =>
  error.response?.data?.message ??
  error.response?.statusText ??
  error.message ??
  'Something went wrong';
