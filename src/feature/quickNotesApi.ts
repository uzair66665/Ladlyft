import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const getTokenFromLocalStorage = async (): Promise<string | null> => {
  return await AsyncStorage.getItem('accessToken');
};

// RTK Query API Slice
export const quickNotesApi = createApi({
  reducerPath: 'quickNotesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://coral-app-sb4dx.ondigitalocean.app/api/v1',
    prepareHeaders: async headers => {
      const token = await getTokenFromLocalStorage();
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: builder => ({
    // ✅ Create Quick Note (POST Request)
    createQuickNote: builder.mutation({
      query: (body: {title: string; content: string}) => ({
        url: '/quicknotes',
        method: 'POST',
        body,
      }),
    }),

    // ✅ Get All Quick Notes (GET Request)
    getAllQuickNotes: builder.query<QuickNote[], void>({
      query: () => '/quicknotes/all-quickNotes',
    }),
  }),
});

export const {useCreateQuickNoteMutation, useGetAllQuickNotesQuery} =
  quickNotesApi;

interface QuickNote {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}
