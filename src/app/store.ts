import {configureStore} from '@reduxjs/toolkit';
// Or from '@reduxjs/toolkit/query/react'
import {setupListeners} from '@reduxjs/toolkit/query';
import {authApi} from '../feature/authApi';
import {quickNotesApi} from '../feature/quickNotesApi';
import {quoteApi} from '../feature/quoteApi';
import {leadLyftApi} from '../feature/leadLyftApi';
import {habitsApi} from '../feature/habitsApi';
import {actionsApi} from '../feature/actionsApi';
import {reportingApi} from '../feature/reportingApi';
import {userApi} from '../feature/usersApi';
import {companyApi} from '../feature/companyApi';
import { newUpdateApi } from '../feature/newUpdatesApi';
import { playbookApi } from '../feature/playbookApi';
import { categoriesApi } from '../feature/categoriesApi';

export const store = configureStore({
  reducer: {
    // Add the generated reducer as a specific top-level slice
    [authApi.reducerPath]: authApi.reducer,
    [quickNotesApi.reducerPath]: quickNotesApi.reducer,
    [categoriesApi.reducerPath]: categoriesApi.reducer,
    [quoteApi.reducerPath]: quoteApi.reducer,
    [leadLyftApi.reducerPath]: leadLyftApi.reducer,
    [habitsApi.reducerPath]: habitsApi.reducer,
    [actionsApi.reducerPath]: actionsApi.reducer,
    [reportingApi.reducerPath]: reportingApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [companyApi.reducerPath]: companyApi.reducer,
    [newUpdateApi.reducerPath]: newUpdateApi.reducer,
    [playbookApi.reducerPath]: playbookApi.reducer,
  },
  // Adding the api middleware enables caching, invalidation, polling,
  // and other useful features of `rtk-query`.
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      quickNotesApi.middleware,
      categoriesApi.middleware,
      quoteApi.middleware,
      leadLyftApi.middleware,
      habitsApi.middleware,
      actionsApi.middleware,
      reportingApi.middleware,
      userApi.middleware,
      companyApi.middleware,
      newUpdateApi.middleware,
      playbookApi.middleware
    ),
});

// optional, but required for refetchOnFocus/refetchOnReconnect behaviors
// see `setupListeners` docs - takes an optional callback as the 2nd arg for customization
setupListeners(store.dispatch);
