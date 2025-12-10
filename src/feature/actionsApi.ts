import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import {omit} from 'lodash';

const getTokenFromLocalStorage = async () => {
  const token = await AsyncStorage.getItem('accessToken');
  return token;
};

interface ClientHabits {
  isArchived: boolean;
}

export const actionsApi = createApi({
  reducerPath: 'actionsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://coral-app-2-npj6e.ondigitalocean.app/api/v1',
  }),
  endpoints: builder => ({
    getClientActions: builder.query<'', ClientHabits>({
      async queryFn(arg, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: `/client-actions?isArchived=${arg.isArchived}`,
            method: 'Get',
            headers: {
              Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
            },
          });
          if (result.error) {
            return {error: result.error};
          }
          return {data: result.data as any};
        } catch (error) {
          return error as any;
        }
      },
    }),
    addAction: builder.mutation({
      async queryFn(body, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: '/client-actions',
            method: 'POST',
            headers: {
              Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
              'Content-Type': 'application/json', // Ensure to set the Content-Type
            },
            body: JSON.stringify(body), // Stringify your body
          });

          if (result.error) {
            return {error: result.error};
          }

          return {data: result.data as any};
        } catch (error) {
          return {error: error as any};
        }
      },
    }),
    updateAction: builder.mutation({
      async queryFn(body, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: '/client-actions',
            method: 'PUT',
            headers: {
              Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
              'Content-Type': 'application/json', // Ensure to set the Content-Type
            },
            body: JSON.stringify(body), // Stringify your body
          });

          if (result.error) {
            return {error: result.error};
          }

          return {data: result.data as any};
        } catch (error) {
          return {error: error as any};
        }
      },
    }),
    deleteAction: builder.mutation({
      async queryFn(body, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: '/client-actions',
            method: 'DELETE',
            headers: {
              Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
              'Content-Type': 'application/json', // Ensure to set the Content-Type
            },
            body: JSON.stringify(body), // Stringify your body
          });

          if (result.error) {
            return {error: result.error};
          }

          return {data: result.data as any};
        } catch (error) {
          return {error: error as any};
        }
      },
    }),
  }),
});

export const {
  useLazyGetClientActionsQuery,
  useUpdateActionMutation,
  useAddActionMutation,
  useDeleteActionMutation,
} = actionsApi;
