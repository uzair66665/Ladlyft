import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const getTokenFromLocalStorage = async () => {
  const token = await AsyncStorage.getItem('accessToken');
  return token;
};

export const newUpdateApi = createApi({
  reducerPath: 'newUpdateApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://coral-app-sb4dx.ondigitalocean.app/api/v1',
  }),
  endpoints: builder => ({
    getNewUpdates: builder.query<'', any>({
        async queryFn(arg, queryApi, extraOptions, baseQuery) {
          try {
            const result = await baseQuery({
              url: '/new-updates',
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
      hitChatbot: builder.mutation({
        async queryFn(body, queryApi, extraOptions, baseQuery) {
          try {
            const result = await baseQuery({
              url: '/chatbot',
              method: 'POST',
              headers: {
                Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
                'Content-Type': 'application/json', 
              },
              body: JSON.stringify(body), 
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
  useGetNewUpdatesQuery,
  useHitChatbotMutation
} = newUpdateApi;
