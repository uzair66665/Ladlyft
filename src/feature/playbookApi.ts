import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { omit } from 'lodash';

const getTokenFromLocalStorage = async () => {
  const token = await AsyncStorage.getItem('accessToken');
  return token;
};

export const playbookApi = createApi({
  reducerPath: 'playbookApi',
  tagTypes:['Goals','TenOutTen','Procrastination'],
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://coral-app-sb4dx.ondigitalocean.app/api/v1',
  }),
  endpoints: builder => ({
    getGoals: builder.query<'', void>({
        async queryFn(arg, queryApi, extraOptions, baseQuery) {
          try {
            const result = await baseQuery({
              url: '/goals',
              method: 'GET',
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
        providesTags:['Goals']
      }),
      updateGoal: builder.mutation({
        async queryFn(body, queryApi, extraOptions, baseQuery) {
          try {
            const result = await baseQuery({
              url: `/goals/${body.id}`,
              method: 'PUT',
              headers: {
                Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
                'Content-Type': 'application/json', 
              },
              body: JSON.stringify(omit(body, ['id'])),
            });
  
            if (result.error) {
              return {error: result.error};
            }
  
            return {data: result.data as any};
          } catch (error) {
            return {error: error as any};
          }
        },
        invalidatesTags:['Goals']
      }),
      addGoal: builder.mutation({
        async queryFn(body, queryApi, extraOptions, baseQuery) {
          try {
            const result = await baseQuery({
              url: '/goals',
              method: 'POST',
              headers: {
                Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
                'Content-Type': 'application/json', 
              },
              body: JSON.stringify(omit(body, ['id'])),
            });
  
            if (result.error) {
              return {error: result.error};
            }
  
            return {data: result.data as any};
          } catch (error) {
            return {error: error as any};
          }
        },
        invalidatesTags:['Goals']
      }),
      deleteGoal: builder.mutation({
        async queryFn(body, queryApi, extraOptions, baseQuery) {
          try {
            const result = await baseQuery({
              url: `/goals/${body.id}`,
              method: 'DELETE',
              headers: {
                Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
                'Content-Type': 'application/json', 
              },
            });
  
            if (result.error) {
              return {error: result.error};
            }
  
            return {data: result.data as any};
          } catch (error) {
            return {error: error as any};
          }
        },
        invalidatesTags:['Goals']
      }),
      getTenOutTen: builder.query<'', void>({
        async queryFn(arg, queryApi, extraOptions, baseQuery) {
          try {
            const result = await baseQuery({
              url: '/ten-out-ten',
              method: 'GET',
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
        providesTags:['TenOutTen']
      }),
      updateTenOutTen: builder.mutation({
        async queryFn(body, queryApi, extraOptions, baseQuery) {
          try {
            const result = await baseQuery({
              url: `/ten-out-ten/${body.id}`,
              method: 'PUT',
              headers: {
                Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
                'Content-Type': 'application/json', 
              },
              body: JSON.stringify(omit(body, ['id'])),
            });
  
            if (result.error) {
              return {error: result.error};
            }
  
            return {data: result.data as any};
          } catch (error) {
            return {error: error as any};
          }
        },
        invalidatesTags:['TenOutTen']
      }),
      addTenOutTen: builder.mutation({
        async queryFn(body, queryApi, extraOptions, baseQuery) {
          try {
            const result = await baseQuery({
              url: '/ten-out-ten',
              method: 'POST',
              headers: {
                Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
                'Content-Type': 'application/json', 
              },
              body: JSON.stringify(omit(body, ['id'])),
            });
  
            if (result.error) {
              return {error: result.error};
            }
  
            return {data: result.data as any};
          } catch (error) {
            return {error: error as any};
          }
        },
        invalidatesTags:['TenOutTen']
      }),
      deleteTenOutTen: builder.mutation({
        async queryFn(body, queryApi, extraOptions, baseQuery) {
          try {
            const result = await baseQuery({
              url: `/ten-out-ten/${body.id}`,
              method: 'DELETE',
              headers: {
                Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
                'Content-Type': 'application/json', 
              },
            });
  
            if (result.error) {
              return {error: result.error};
            }
  
            return {data: result.data as any};
          } catch (error) {
            return {error: error as any};
          }
        },
        invalidatesTags:['TenOutTen']
      }),
      getProcras: builder.query<'', void>({
        async queryFn(arg, queryApi, extraOptions, baseQuery) {
          try {
            const result = await baseQuery({
              url: '/procrastination?categorywise=true',
              method: 'GET',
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
        providesTags:['Procrastination']
      }),
      addProcras: builder.mutation({
        async queryFn(body, queryApi, extraOptions, baseQuery) {
          try {
            const result = await baseQuery({
              url: '/procrastination',
              method: 'POST',
              headers: {
                Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
                'Content-Type': 'application/json', 
              },
              body: body
            });
  
            if (result.error) {
              return {error: result.error};
            }
  
            return {data: result.data as any};
          } catch (error) {
            return {error: error as any};
          }
        },
        invalidatesTags:['Procrastination']
      }),
      deleteProcras: builder.mutation({
        async queryFn(body, queryApi, extraOptions, baseQuery) {
          try {
            const result = await baseQuery({
              url: `/procrastination/${body.id}`,
              method: 'DELETE',
              headers: {
                Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
                'Content-Type': 'application/json', 
              },
            });
  
            if (result.error) {
              return {error: result.error};
            }
  
            return {data: result.data as any};
          } catch (error) {
            return {error: error as any};
          }
        },
        invalidatesTags:['Procrastination']
      }),
      updateProcras: builder.mutation({
        async queryFn(body, queryApi, extraOptions, baseQuery) {
          try {
            const result = await baseQuery({
              url: `/procrastination/${body.id}`,
              method: 'PUT',
              headers: {
                Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
                'Content-Type': 'application/json', 
              },
              body: JSON.stringify(omit(body, ['id'])),
            });
  
            if (result.error) {
              return {error: result.error};
            }
  
            return {data: result.data as any};
          } catch (error) {
            return {error: error as any};
          }
        },
        invalidatesTags:['Procrastination']
      }),
   }),
});

export const {
  useGetGoalsQuery,
  useUpdateGoalMutation,
  useAddGoalMutation,
  useDeleteGoalMutation,
  useGetTenOutTenQuery,
  useAddTenOutTenMutation,
  useUpdateTenOutTenMutation,
  useDeleteTenOutTenMutation,
  useGetProcrasQuery,
  useAddProcrasMutation,
  useDeleteProcrasMutation,
  useUpdateProcrasMutation
} = playbookApi;
