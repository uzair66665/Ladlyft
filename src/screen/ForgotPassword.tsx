/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect} from 'react';
import {
  Heading,
  Image,
  VStack,
  FormControl,
  FormControlLabel,
  FormControlLabelText,
  Input,
  InputField,
  InputSlot,
  HStack,
  Button,
  ButtonText,
  ButtonIcon,
  Text,
  Pressable,
  ScrollView,
  Box,
  FormControlErrorText,
  FormControlError,
  Spinner,
  useToast,
} from '@gluestack-ui/themed';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';
import {Formik} from 'formik';

import {styles} from '../styles/index.style';
import EmailSVG from '../assets/icons/Email';
import KeySVG from '../assets/icons/Key';
import ArrowBack from '../assets/icons/Arrowback';
import {forgotValidationSchema} from '../utils';
import {useForgotPasswordMutation} from '../feature/authApi';
import {ToastMessage} from '../components/ToastMessage';

export const ForgotPassword = () => {
  const navigation = useNavigation<any>();
  const Toast = useToast();

  const [forgotPassword, {data, isSuccess, isError, error, isLoading}] =
    useForgotPasswordMutation<any>();

  useEffect(() => {
    if (isError) {
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage message={`${error?.data?.message}`} status={'error'} />
        ),
      });
    } else if (isSuccess) {
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage message={data?.message} status={'success'} />
        ),
      });
      navigation.navigate('Login');
    }
  }, [isError, isSuccess]);

  return (
    <VStack
      bg={'#385FF9'}
      flex={1}
      justifyContent="center"
      gap={30}
      alignItems="center">
      <Image
        source={require('../assets/ellipse.png')}
        width={150}
        height={150}
        mt={'$16'}
        position="relative"
        alt={'ellipse'}
      />
      <Image
        position="absolute"
        top={'$24'}
        source={require('../assets/logo.png')}
        size="md"
        alt={'logo'}
      />
      <Box flex={1} bg={'#F8F9FF'} w="$full" borderTopLeftRadius={100}>
        <ScrollView
          borderTopLeftRadius={100}
          contentContainerStyle={styles.flexGrow}>
          <VStack flex={1} justifyContent="center" alignItems="center">
            <KeySVG />
            <Heading size={'xl'} fontFamily="Poppins-Bold">
              Forgot Password
            </Heading>
            <Text mt={'$2'} fontFamily="Poppins" color="$black">
              Enter your email, to get reset link
            </Text>
            <Formik
              validationSchema={forgotValidationSchema}
              initialValues={{email: undefined}}
              onSubmit={values =>
                forgotPassword({
                  email: values.email,
                  redirectURL: 'leadlyft://Login',
                })
              }>
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
              }: any) => (
                <>
                  <FormControl mt={'$6'} w={'$80'}>
                    <FormControlLabel>
                      <FormControlLabelText
                        color={'#959595'}
                        fontFamily="Poppins-Light"
                        fontWeight={'$light'}>
                        Email
                      </FormControlLabelText>
                    </FormControlLabel>
                    <Input
                      bg={'$white'}
                      borderColor="#E3E9FF"
                      borderRadius={12}>
                      <InputField
                        autoCapitalize={'none'}
                        onChangeText={handleChange('email')}
                        onBlur={handleBlur('email')}
                        value={values.email}
                        keyboardType={'email-address'}
                        size="md"
                      />
                      <InputSlot mr={'$4'}>
                        <EmailSVG />
                      </InputSlot>
                    </Input>
                    {errors?.email && (
                      <FormControlError>
                        <FormControlErrorText>
                          {errors.email}
                        </FormControlErrorText>
                      </FormControlError>
                    )}
                  </FormControl>
                  <Pressable mt={'$4'} onPress={() => handleSubmit(values)}>
                    <LinearGradient
                      start={{x: 0, y: 0}}
                      end={{x: 1, y: 0}}
                      colors={['#F58222', '#EF4136']}
                      style={styles.gradient_button}>
                      {isLoading ? (
                        <Spinner color={'#ffffff'} />
                      ) : (
                        <Text
                          fontFamily="Poppins-Light"
                          fontWeight={'$light'}
                          color={'$white'}
                          textAlign="center">
                          Get Link
                        </Text>
                      )}
                    </LinearGradient>
                  </Pressable>
                </>
              )}
            </Formik>
            <HStack alignItems="center" gap={'$1'} mt={'$5'}>
              <Button
                variant="link"
                onPress={() => navigation.navigate('Login')}>
                <ButtonIcon>
                  <ArrowBack />
                </ButtonIcon>
                <ButtonText
                  ml={'$1'}
                  color={'#EF4136'}
                  fontSize={'$sm'}
                  fontFamily="Poppins"
                  fontWeight={'$normal'}>
                  Back to log in
                </ButtonText>
              </Button>
            </HStack>
          </VStack>
        </ScrollView>
      </Box>
    </VStack>
  );
};
