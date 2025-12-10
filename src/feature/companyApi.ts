import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const getTokenFromLocalStorage = async () => {
  const token = await AsyncStorage.getItem('accessToken');
  return token;
};

export const companyApi = createApi({
  reducerPath: 'companyApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://coral-app-2-npj6e.ondigitalocean.app/api/v1',
  }),
  endpoints: builder => ({
    getCompanies: builder.query<number, void>({
      async queryFn(arg, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: '/companies',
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
    createCompany: builder.mutation({
      async queryFn(body, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: '/companies',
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
    createDepartment: builder.mutation({
      async queryFn(body, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: '/departments',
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
  }),
});

export const {
  useGetCompaniesQuery,
  useCreateCompanyMutation,
  useCreateDepartmentMutation,
} = companyApi;
