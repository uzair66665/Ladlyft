/* eslint-disable @typescript-eslint/no-unused-vars */
import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const getTokenFromLocalStorage = async () => {
  const token = await AsyncStorage.getItem('accessToken');
  return token;
};

type UploadProfileImage = {
  file: any;
  userId: number;
};

const updateImageUsingFetch = async ({url, file}: {url: string; file: any}) => {
  try {
    const response = await axios.put(url, file, {
      headers: {
        'content-type': file.type,
        'x-amz-acl': 'public-read',
      },
    });
    const data = await response.data;
    return data;
  } catch (err) {
    throw err;
  }
};

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://coral-app-sb4dx.ondigitalocean.app/api/v1',
  }),
  endpoints: builder => ({
    login: builder.mutation({
      query: body => ({
        url: '/auth/login',
        method: 'Post',
        body,
      }),
    }),
    register: builder.mutation({
      query: body => {
        return {
          url: '/auth/register',
          method: 'Post',
          body,
        };
      },
    }),
    forgotPassword: builder.mutation({
      query: body => {
        return {
          url: '/auth/forgot-password',
          method: 'Post',
          body,
        };
      },
    }),
    getUser: builder.query<number, void>({
      async queryFn(arg, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: '/auth/get-me',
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
    uploadProfileImage: builder.query<'', UploadProfileImage>({
      async queryFn(arg, queryApi, extraOptions, baseQuery) {
        try {
          const uri = arg.file.uri;
          const type = arg.file.type;
          const filename = uri.split('/').pop();

          let compressedFile = arg.file;
          const result: any = await baseQuery({
            url: `/auth/generate-presigned-url/${filename}?type=${type}&mediaType=gallery&userId=${arg.userId}`,
            method: 'Get',
            headers: {
              Authorization: `Bearer ${await getTokenFromLocalStorage()}`,
            },
          });

          if (result.error) {
            return {error: result.error};
          }

          const response = await updateImageUsingFetch({
            url: result?.data?.url,
            file: compressedFile,
          });

          return {data: result.data as any};
        } catch (error) {
          return error as any;
        }
      },
    }),
    uploadMe: builder.mutation({
      async queryFn(body, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: '/auth/update-me',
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
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useForgotPasswordMutation,
  useGetUserQuery,
  useLazyGetUserQuery,
  useLazyUploadProfileImageQuery,
  useUploadMeMutation,
} = authApi;
