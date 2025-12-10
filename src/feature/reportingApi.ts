/* eslint-disable @typescript-eslint/no-unused-vars */
import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const getTokenFromLocalStorage = async () => {
  const token = await AsyncStorage.getItem('accessToken');
  return token;
};

type UploadImage = {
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

export const reportingApi = createApi({
  reducerPath: 'reportingApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://coral-app-2-npj6e.ondigitalocean.app/api/v1',
  }),
  endpoints: builder => ({
    uploadImage: builder.query<'', UploadImage>({
      async queryFn(arg, queryApi, extraOptions, baseQuery) {
        try {
          const uri = arg.file.uri;
          const type = arg.file.type;
          const filename = uri.split('/').pop();

          let compressedFile = arg.file;
          const result: any = await baseQuery({
            url: `/reporting/generate-presigned-url/${filename}?type=${type}&mediaType=gallery&userId=${arg.userId}`,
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
    createReport: builder.mutation({
      async queryFn(body, queryApi, extraOptions, baseQuery) {
        try {
          const result = await baseQuery({
            url: '/reporting/create',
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

export const {useLazyUploadImageQuery, useCreateReportMutation} = reportingApi;
