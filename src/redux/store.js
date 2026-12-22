import { configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';
import storageModule from 'redux-persist/lib/storage';
import { authReducer } from './auth/slice.js';
import { currencyReducer } from './currency/slice.js';
import { financeReducer } from './finance/slice.js';
import { globalReducer } from './global/slice.js';
import { statisticsReducer } from './statistics/slice.js';

// redux-persist is a CommonJS package: depending on the bundler the default
// export can be wrapped once more, so unwrap it
const storage = storageModule.default ?? storageModule;

// only the token of the logged in user is saved to localStorage
const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['token'],
};

export const store = configureStore({
  reducer: {
    auth: persistReducer(authPersistConfig, authReducer),
    finance: financeReducer,
    statistics: statisticsReducer,
    currency: currencyReducer,
    global: globalReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
