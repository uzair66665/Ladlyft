/* eslint-disable react-hooks/exhaustive-deps */
import React, {useState, useEffect} from 'react';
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
  Text,
  ScrollView,
  Box,
  FormControlError,
  FormControlErrorText,
  useToast,
} from '@gluestack-ui/themed';
import {useNavigation} from '@react-navigation/native';
import {Formik} from 'formik';

import {styles} from '../styles/index.style';
import EmailSVG from '../assets/icons/Email';
import PhoneSVG from '../assets/icons/Phone';
import PassVisibleSVG from '../assets/icons/PasswordVisible';
import PassHiddenSVG from '../assets/icons/PasswordHidden';
import PersonSVG from '../assets/icons/Person';
import {signupValidationSchema} from '../utils';
import {GestureResponderEvent} from 'react-native';
import {useRegisterMutation} from '../feature/authApi';
import {ToastMessage} from '../components/ToastMessage';
import {CustomButton} from '../components/CustomButton';

export const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigation = useNavigation<any>();
  const Toast = useToast();

  const [register, {data, isSuccess, isError, error, isLoading}] =
    useRegisterMutation<any>();

  useEffect(() => {
    if (isSuccess) {
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage message={`${data?.message}`} status={'success'} />
        ),
      });
      navigation.navigate('Login');
    }
  }, [isSuccess]);

  useEffect(() => {
    if (isError) {
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage message={`${error?.data?.message}`} status={'error'} />
        ),
      });
    }
  }, [isError]);

  const handleState = () => {
    setShowPassword(showState => {
      return !showState;
    });
  };

  const handleConfirmState = () => {
    setShowConfirmPassword(showState => {
      return !showState;
    });
  };

  return (
    <VStack
      bg={'#385FF9'}
      flex={1}
      justifyContent="center"
      gap={50}
      alignItems="center">
      <Image
        source={require('../assets/logo.png')}
        mt={'$24'}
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
            <Heading size={'xl'} mt={'$4'} fontFamily="Poppins-Bold">
              Sign Up
            </Heading>
            <Formik
              validationSchema={signupValidationSchema}
              initialValues={{
                email: '',
                firstName: '',
                lastName: '',
                phoneNumber: '',
                password: '',
                confirmPassword: '',
              }}
              onSubmit={values => {
                register({
                  email: values.email,
                  firstName: values.firstName,
                  lastName: values.lastName,
                  password: values.password,
                });
              }}>
              {({handleChange, handleBlur, handleSubmit, values, errors}) => (
                <>
                  <FormControl mt={'$6'} w={'$80'} isRequired>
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
                        autoCapitalize="none"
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
                    {errors.email && (
                      <FormControlError>
                        <FormControlErrorText>
                          {errors.email}
                        </FormControlErrorText>
                      </FormControlError>
                    )}
                  </FormControl>
                  <FormControl mt={'$6'} w={'$80'} isRequired>
                    <FormControlLabel>
                      <FormControlLabelText
                        color={'#959595'}
                        fontFamily="Poppins-Light"
                        fontWeight={'$light'}>
                        First Name
                      </FormControlLabelText>
                    </FormControlLabel>
                    <Input
                      bg={'$white'}
                      borderColor="#E3E9FF"
                      borderRadius={12}>
                      <InputField
                        onChangeText={handleChange('firstName')}
                        onBlur={handleBlur('firstName')}
                        value={values.firstName}
                      />
                      <InputSlot mr={'$4'}>
                        <PersonSVG color="#87807D" />
                      </InputSlot>
                    </Input>
                    {errors?.firstName && (
                      <FormControlError>
                        <FormControlErrorText>
                          {errors.firstName}
                        </FormControlErrorText>
                      </FormControlError>
                    )}
                  </FormControl>
                  <FormControl mt={'$6'} w={'$80'} isRequired>
                    <FormControlLabel>
                      <FormControlLabelText
                        color={'#959595'}
                        fontFamily="Poppins-Light"
                        fontWeight={'$light'}>
                        Last Name
                      </FormControlLabelText>
                    </FormControlLabel>
                    <Input
                      bg={'$white'}
                      borderColor="#E3E9FF"
                      borderRadius={12}>
                      <InputField
                        onChangeText={handleChange('lastName')}
                        onBlur={handleBlur('lastName')}
                        value={values.lastName}
                      />
                      <InputSlot mr={'$4'}>
                        <PersonSVG color="#87807D" />
                      </InputSlot>
                    </Input>
                    {errors?.lastName && (
                      <FormControlError>
                        <FormControlErrorText>
                          {errors.lastName}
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
                        Phone Number
                      </FormControlLabelText>
                    </FormControlLabel>
                    <Input
                      bg={'$white'}
                      borderColor="#E3E9FF"
                      borderRadius={12}>
                      <InputField
                        onChangeText={handleChange('phoneNumber')}
                        onBlur={handleBlur('phoneNumber')}
                        value={values.phoneNumber}
                        keyboardType={'phone-pad'}
                        size="md"
                      />
                      <InputSlot mr={'$4'}>
                        <PhoneSVG />
                      </InputSlot>
                    </Input>
                  </FormControl>
                  <FormControl mt={'$6'} w={'$80'} isRequired>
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
                    {errors?.password && (
                      <FormControlError>
                        <FormControlErrorText>
                          {errors.password}
                        </FormControlErrorText>
                      </FormControlError>
                    )}
                  </FormControl>
                  <FormControl mt={'$6'} w={'$80'} isRequired>
                    <FormControlLabel>
                      <FormControlLabelText
                        color={'#959595'}
                        fontFamily="Poppins-Light"
                        fontWeight={'$light'}>
                        Confirm Password
                      </FormControlLabelText>
                    </FormControlLabel>
                    <Input
                      bg={'$white'}
                      borderColor="#E3E9FF"
                      borderRadius={12}>
                      <InputField
                        onChangeText={handleChange('confirmPassword')}
                        onBlur={handleBlur('confirmPassword')}
                        value={values.confirmPassword}
                        type={showConfirmPassword ? 'text' : 'password'}
                      />
                      <InputSlot pr="$3" onPress={handleConfirmState}>
                        {!showConfirmPassword ? (
                          <PassVisibleSVG />
                        ) : (
                          <PassHiddenSVG />
                        )}
                      </InputSlot>
                    </Input>
                    {errors?.confirmPassword && (
                      <FormControlError>
                        <FormControlErrorText>
                          {errors.confirmPassword}
                        </FormControlErrorText>
                      </FormControlError>
                    )}
                  </FormControl>
                  <Box mt={'$4'}>
                    <CustomButton
                      handleSubmit={
                        handleSubmit as (e?: GestureResponderEvent) => void
                      }
                      isLoading={isLoading}
                      title={'Sign Up'}
                    />
                  </Box>
                </>
              )}
            </Formik>
            <HStack alignItems="center" gap={'$1'} my={'$5'}>
              <Text
                fontSize={'$sm'}
                color="#959595"
                fontFamily="Poppins-Light"
                fontWeight={'$light'}>
                Already have an account?
              </Text>
              <Button
                variant="link"
                onPress={() => navigation.navigate('Login')}>
                <ButtonText
                  color={'#EF4136'}
                  fontSize={'$sm'}
                  fontFamily="Poppins"
                  fontWeight={'$medium'}>
                  Log In
                </ButtonText>
              </Button>
            </HStack>
          </VStack>
        </ScrollView>
      </Box>
    </VStack>
  );
};
