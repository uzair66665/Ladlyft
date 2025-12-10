/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react';
import {
  Box,
  FormControl,
  FormControlLabel,
  FormControlLabelText,
  Input,
  InputField,
  Pressable,
  Text,
  Textarea,
  TextareaInput,
  useToast,
  ScrollView,
  Image,
} from '@gluestack-ui/themed';
import {SafeAreaView} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';

import {styles} from '../../styles/index.style';
import {useGetUserQuery} from '../../feature/authApi';
import {
  useCreateReportMutation,
  useLazyUploadImageQuery,
} from '../../feature/reportingApi';
import {ToastMessage} from '../../components/ToastMessage';
import {CustomButton} from '../../components/CustomButton';

export const Help = () => {
  const {data} = useGetUserQuery<any>();
  const Toast = useToast();
  const [image, setImage] = useState<any>(null);
  const [message, setMessage] = useState<any>();
  const [name, setName] = useState<any>();
  const [uploadImage, {data: imageData, isLoading, error}] =
    useLazyUploadImageQuery<any>();
  const [
    createReport,
    {data: report, isLoading: isReportLoading, error: reportError},
  ] = useCreateReportMutation<any>();
  console.log(report);

  const showToast = (title: string, status: string) => {
    Toast.show({
      placement: 'top',
      render: () => <ToastMessage message={title} status={status} />,
    });
  };

  useEffect(() => {
    if (error) {
      showToast(error?.data?.message, 'error');
    } else if (reportError) {
      showToast(reportError?.data?.message, 'error');
    }
  }, [error, reportError]);

  useEffect(() => {
    if (report) {
      showToast(report?.message, 'success');
      setMessage(null);
      setName(null);
      setImage(null);
    }
  }, [report]);

  useEffect(() => {
    if (imageData) {
      createReport({
        file: imageData?.path,
        email: data?.user?.email,
        message,
        name,
      });
    }
  }, [imageData]);

  const selectImage = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        includeBase64: false,
      },
      async (response: any) => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response?.error) {
          console.log('ImagePicker Error: ', response?.error);
        } else {
          setImage(response.assets[0]);
        }
      },
    );
  };

  const submit = () => {
    const userId = data?.user?.id;
    uploadImage({
      file: image,
      userId: userId,
    });
  };

  return (
    <Box flex={1} bg={'#f8f9ff'} p={'$4'}>
      <SafeAreaView style={styles.flex}>
        <ScrollView
          contentContainerStyle={styles.flexGrow}
          showsVerticalScrollIndicator={false}>
          <Box pt={'$10'}>
            <Text
              fontFamily="Poppins"
              fontWeight={'$bold'}
              color={'$black'}
              fontSize={'$lg'}>
              Report a Problem or Ask for Help.
            </Text>
            <FormControl mt={'$4'}>
              <FormControlLabel>
                <FormControlLabelText fontFamily="Poppins" fontWeight={'$400'}>
                  Email
                </FormControlLabelText>
              </FormControlLabel>
              <Input
                borderColor="#e3e9ff"
                bg={'#ffffff'}
                borderRadius={10}
                isReadOnly>
                <InputField value={data?.user?.email} />
              </Input>
            </FormControl>
            <FormControl mt={'$4'} isRequired>
              <FormControlLabel>
                <FormControlLabelText fontFamily="Poppins" fontWeight={'$400'}>
                  Name
                </FormControlLabelText>
              </FormControlLabel>
              <Input borderColor="#e3e9ff" bg={'#ffffff'} borderRadius={10}>
                <InputField onChangeText={setName} />
              </Input>
            </FormControl>
            <FormControl mt={'$4'} isRequired>
              <FormControlLabel>
                <FormControlLabelText fontFamily="Poppins" fontWeight={'$400'}>
                  Message
                </FormControlLabelText>
              </FormControlLabel>
              <Textarea borderColor="#e3e9ff" bg={'#ffffff'} borderRadius={10}>
                <TextareaInput onChangeText={setMessage} />
              </Textarea>
            </FormControl>
            <FormControl my={'$4'}>
              <FormControlLabel>
                <FormControlLabelText fontFamily="Poppins" fontWeight={'$400'}>
                  Please add a screenshot to help us understand the issue
                  better.
                </FormControlLabelText>
              </FormControlLabel>
              <Pressable
                borderColor="#e3e9ff"
                bg={'#ffffff'}
                borderWidth={1}
                borderRadius={10}
                height={200}
                justifyContent="center"
                alignItems="center"
                onPress={selectImage}>
                {image ? (
                  <Image
                    source={{uri: image?.uri}}
                    alt={'image'}
                    w={'100%'}
                    h={'100%'}
                    borderRadius={10}
                  />
                ) : (
                  <Text fontFamily="Poppins">Click to select an image</Text>
                )}
              </Pressable>
            </FormControl>
            <Box alignItems="center">
              <CustomButton
                handleSubmit={submit}
                isLoading={isLoading || isReportLoading}
                title="Send Request"
              />
            </Box>
          </Box>
        </ScrollView>
      </SafeAreaView>
    </Box>
  );
};
