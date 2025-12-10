import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const getTokenFromLocalStorage = async (): Promise<string | null> => {
  return await AsyncStorage.getItem('accessToken');
};

// RTK Query API Slice for Categories
export const categoriesApi = createApi({
  reducerPath: 'categoriesApi',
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
    // ✅ Get All Categories (GET Request)
    getCategories: builder.query<Category[], void>({
      query: () => '/leadlyft-categories',
    }),
  }),
});

export const { useGetCategoriesQuery } = categoriesApi;

interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}
