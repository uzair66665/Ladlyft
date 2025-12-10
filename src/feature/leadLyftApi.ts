import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {omit} from 'lodash';

const getTokenFromLocalStorage = async () => {
  const token = await AsyncStorage.getItem('accessToken');
  return token;
};

type Categories = {
  id: number;
};

type ClientLeadLyft = {
  params: string;
};

type Performance = {
  category: string;
    duration: string;
    startDate: string;
    endDate: string;
    range: string;
    favoritesOnly: boolean;
}

export const leadLyftApi = createApi({
  reducerPath: 'leadLyftApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://coral-app-sb4dx.ondigitalocean.app/api/v1',
  }),
  endpoints: builder => ({
    getLeadLyftCategories: builder.query<'', Categories>({
      async queryFn(arg, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: `/leadlyft-categories?clientId=${arg?.id}`,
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
    getClientLeadLyft: builder.query<'', ClientLeadLyft>({
      async queryFn(arg, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: `/client-lead-lyfts?${arg.params}`,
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
    getClientHabit: builder.query<'', void>({
      async queryFn(arg, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: '/client-habits',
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
    getClientActions: builder.query<'', void>({
      async queryFn(arg, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: '/client-actions',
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
    addLogs: builder.mutation({
      async queryFn(body, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: '/client-lead-lyfts/multipleScores',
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
    addLeadLyftCategory: builder.mutation({
      async queryFn(body, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: '/leadlyft-categories',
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
    updateLeadLyftCategory: builder.mutation({
      async queryFn(body, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: `/leadlyft-categories/${body.id}`,
            method: 'PATCH',
            headers: {
              Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
              'Content-Type': 'application/json', // Ensure to set the Content-Type
            },
            body: JSON.stringify(omit(body, ['id'])), // Stringify your body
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
    toggleLeadLyftFavorite: builder.mutation({
      async queryFn(body, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: `/client-lead-lyfts/favourite/${body.id}`,
            method: 'PUT',
            headers: {
              Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
              'Content-Type': 'application/json', // Ensure to set the Content-Type
            },
            body: JSON.stringify(omit(body, ['id'])), // Stringify your body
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
    getClientPerformance: builder.mutation<'', Performance>({
      async queryFn(body, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: `/client-lead-lyfts/performance`,
            method: 'POST',
            headers: {
              Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
            },
            body: body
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
    getDashboard: builder.mutation<'', any>({
      async queryFn(body, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: '/client-lead-lyfts/dashboard',
            method: 'POST',
            headers: {
              Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
            },
            body: body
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
    deleteLeadLyftCategory: builder.mutation({
      async queryFn(body, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: `/leadlyft-categories/${body.id}`,
            method: 'DELETE',
            headers: {
              Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
              'Content-Type': 'application/json', // Ensure to set the Content-Type
            },
            body: JSON.stringify(omit(body, ['id'])), // Stringify your body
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
  useLazyGetLeadLyftCategoriesQuery,
  useLazyGetClientLeadLyftQuery,
  useLazyGetClientHabitQuery,
  useLazyGetClientActionsQuery,
  useGetClientPerformanceMutation,
  useAddLogsMutation,
  useAddLeadLyftCategoryMutation,
  useUpdateLeadLyftCategoryMutation,
  useDeleteLeadLyftCategoryMutation,
  useToggleLeadLyftFavoriteMutation,
  useGetDashboardMutation,
} = leadLyftApi;
