/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react';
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
  Divider,
  Text,
  Pressable,
  ScrollView,
  Box,
  FormControlErrorText,
  FormControlError,
  useToast,
} from '@gluestack-ui/themed';
import {useNavigation} from '@react-navigation/native';
import {Formik} from 'formik';

import {styles} from '../styles/index.style';
import EmailSVG from '../assets/icons/Email';
import PassVisibleSVG from '../assets/icons/PasswordVisible';
import PassHiddenSVG from '../assets/icons/PasswordHidden';
import GoogleSVG from '../assets/icons/Google';
import AppleSVG from '../assets/icons/Apple';
import {loginValidationSchema} from '../utils';
import {useLoginMutation} from '../feature/authApi';
import {ToastMessage} from '../components/ToastMessage';
import {useAuth} from '../context/AuthContext';
import {CustomButton} from '../components/CustomButton';
import {
  GoogleSignin,
  GoogleSigninButton,
  statusCodes,
} from '@react-native-google-signin/google-signin';

export const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigation = useNavigation<any>();
  const Toast = useToast();
  const {login: userLogin}: any = useAuth();

  const [login, {data, isSuccess, isError, error, isLoading}] =
    useLoginMutation<any>();

  const handleState = () => {
    setShowPassword(showState => {
      return !showState;
    });
  };

  GoogleSignin.configure({
    iosClientId:
      '709367194850-u6a0ssdm2dpavkc6dnth2mc2oldfj1cr.apps.googleusercontent.com',
  });

  const signIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      console.log('respose', response);
      // if (isSuccessResponse(response)) {
      //   setState({ userInfo: response.data });
      // } else {
      //   // sign in was cancelled by user
      // }
    } catch (error: any) {
      console.log('errorrrr', error);
      if (error) {
        switch (error.code) {
          case statusCodes.IN_PROGRESS:
            // operation (eg. sign in) already in progress
            break;
          case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
            // Android only, play services not available or outdated
            break;
          default:
          // some other error happened
        }
      } else {
        // an error that's not related to google sign in occurred
      }
    }
  };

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
          <ToastMessage message={'Login Successfull!'} status={'success'} />
        ),
      });
      userLogin(data?.tokens?.access?.token, data?.tokens?.access?.expires);
      navigation.navigate('Main', {
        screen: 'Home',
      });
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
      <Box
        flex={1}
        bg={'#F8F9FF'}
        w="$full"
        borderTopLeftRadius={100}
        borderTopRightRadius={0}
        borderBottomLeftRadius={0}
        borderBottomRightRadius={0}>
        <ScrollView
          borderTopLeftRadius={100}
          borderTopRightRadius={0}
          borderBottomLeftRadius={0}
          borderBottomRightRadius={0}
          contentContainerStyle={styles.flexGrow}>
          <VStack flex={1} justifyContent="center" alignItems="center">
            <Heading size={'xl'} fontFamily="Poppins-Bold">
              Login
            </Heading>
            <Formik
              validationSchema={loginValidationSchema}
              initialValues={{email: undefined, password: undefined}}
              onSubmit={values =>
                login({email: values.email, password: values.password})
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
                  <FormControl mt={'$6'} w={'$80'}>
                    <FormControlLabel>
                      <FormControlLabelText
                        color={'#959595'}
                        fontFamily="Poppins-Light"
                        fontWeight={'$light'}>
                        Password
                      </FormControlLabelText>
                    </FormControlLabel>
                    <Input
                      bg={'$white'}
                      borderColor="#E3E9FF"
                      borderRadius={12}>
                      <InputField
                        onChangeText={handleChange('password')}
                        onBlur={handleBlur('password')}
                        value={values.password}
                        type={showPassword ? 'text' : 'password'}
                      />
                      <InputSlot pr="$3" onPress={handleState}>
                        {!showPassword ? <PassVisibleSVG /> : <PassHiddenSVG />}
                      </InputSlot>
                    </Input>
                    {errors.password && (
                      <FormControlError>
                        <FormControlErrorText>
                          {errors.password}
                        </FormControlErrorText>
                      </FormControlError>
                    )}
                  </FormControl>
                  <HStack mt={'$2'} w={'$80'} justifyContent={'flex-end'}>
                    <Button
                      variant={'link'}
                      onPress={() => navigation.navigate('ForgotPassword')}>
                      <ButtonText
                        color="#385FF9"
                        fontFamily="Poppins-Light"
                        fontWeight={'$light'}>
                        Forgot Password?
                      </ButtonText>
                    </Button>
                  </HStack>
                  <Box mt={'$4'}>
                    <CustomButton
                      handleSubmit={() => handleSubmit(values)}
                      isLoading={isLoading}
                      title={'Log In'}
                    />
                  </Box>
                </>
              )}
            </Formik>
            <HStack alignItems="center" gap={'$3'} mt={'$5'}>
              <Divider w={'$10'} bgColor="#edf1ff" />
              <Text
                fontSize={'$xs'}
                color="#959595"
                fontFamily="Poppins-Light"
                fontWeight={'$light'}>
                Or Login with
              </Text>
              <Divider w={'$10'} bgColor="#edf1ff" />
            </HStack>
            <HStack alignItems="center" mt={'$5'} gap={'$4'}>
              <Pressable
                borderRadius="$full"
                backgroundColor="$white"
                borderColor="#E3E9FF"
                borderWidth={1}
                w={'$12'}
                h={'$12'}
                alignItems={'center'}
                justifyContent={'center'}
                onPress={() => signIn()}>
                <GoogleSVG />
              </Pressable>
              <Pressable
                borderRadius="$full"
                backgroundColor="$white"
                borderColor="#E3E9FF"
                borderWidth={1}
                w={'$12'}
                h={'$12'}
                alignItems={'center'}
                justifyContent={'center'}>
                <AppleSVG />
              </Pressable>
            </HStack>
            <HStack alignItems="center" gap={'$1'} mt={'$5'}>
              <Text
                fontSize={'$sm'}
                color="#959595"
                fontFamily="Poppins"
                fontWeight={'$normal'}>
                Don't have an account?
              </Text>
              <Button
                variant="link"
                onPress={() => navigation.navigate('SignUp')}>
                <ButtonText
                  color={'#EF4136'}
                  fontSize={'$sm'}
                  fontFamily="Poppins"
                  fontWeight={'$normal'}>
                  Register
                </ButtonText>
              </Button>
            </HStack>
          </VStack>
        </ScrollView>
      </Box>
    </VStack>
  );
};
