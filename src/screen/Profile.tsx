/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react';
import {
  Box,
  Image,
  Text,
  VStack,
  useToast,
  Pressable,
  Button,
  ButtonText,
  HStack,
  Divider,
  ChevronRightIcon,
  ScrollView,
  Spinner,
} from '@gluestack-ui/themed';
import {startCase} from 'lodash';
import {SafeAreaView} from 'react-native';
import HTMLView from 'react-native-htmlview';
import he from 'he';
import {launchImageLibrary} from 'react-native-image-picker';

import {
  useGetUserQuery,
  useLazyUploadProfileImageQuery,
  useUploadMeMutation,
} from '../feature/authApi';
import {ToastMessage} from '../components/ToastMessage';
import ProfileSVG from '../assets/ProfileEllipse';
import EditSVG from '../assets/icons/Edit';
import {styles} from '../styles/index.style';
import {useAuth} from '../context/AuthContext';
import PassVisibleSVG from '../assets/icons/PasswordVisible';
import BuildingSVG from '../assets/icons/Building';
import NoteBookSVG from '../assets/icons/NoteBook';
import PeopleSVG from '../assets/icons/People';
import {useDisclose} from '../hooks';
import {CustomModal} from '../components';
import PassHiddenSVG from '../assets/icons/PasswordHidden';
import axios from 'axios';

export const Profile = () => {
  const {data, error, refetch} = useGetUserQuery<any>();
  const Toast = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [image, setImage] = useState(null);
  const {logout}: any = useAuth();
  const {isOpen, onClose, onOpen} = useDisclose();
  const [uploadProfileImage, {data: uploadData, error: uploadError}] =
    useLazyUploadProfileImageQuery<any>();
  const [updateMe, {error: updateError}] = useUploadMeMutation<any>();

  useEffect(() => {
    if (error || uploadError || updateError) {
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage
            message={
              `${error?.data?.message}` ||
              uploadError?.data?.message ||
              updateError?.data?.message
            }
            status={'error'}
          />
        ),
      });
    }
  }, [error, uploadError, updateError]);

  useEffect(() => {
    if (uploadData) {
      updateMe({profileImage: uploadData?.path});
      refetch();
    }
  }, [uploadData]);

  useEffect(() => {
    async function fetchImage() {
      if (data?.user?.profileImage) {
        const response = await axios.get(data?.user?.profileImage);
        setIsLoading(false);
        setImage(
          response?.data ? response?.data?.uri : data?.user?.profileImage,
        );
      }
    }
    fetchImage();
  }, [data?.user?.profileImage]);

  const modalBody = () => {
    return (
      <Box>
        <VStack justifyContent="center" alignItems="center" mb={'$4'}>
          <Box position="relative">
            <ProfileSVG />
            <Box position="absolute" right={0} bottom={0} left={5} top={5}>
              <Pressable
                bg="$white"
                width={137}
                height={137}
                borderColor="$white"
                borderWidth={2}
                borderRadius={70}
                justifyContent="center"
                alignItems="center">
                {data && data?.user?.coach?.profileImage ? (
                  <Image
                    size={'xl'}
                    borderRadius={100}
                    source={{uri: data?.user?.coach?.profileImage}}
                    alt={'profile'}
                  />
                ) : (
                  <Text color="$black">
                    {data
                      ? `${startCase(data?.user?.coach?.firstName)} ${startCase(
                          data?.user?.coach?.lastName,
                        )}`
                      : 'U'}
                  </Text>
                )}
              </Pressable>
            </Box>
          </Box>
          <Text
            color="$black"
            mt={'$4'}
            fontFamily="Poppins-Bold"
            fontWeight={'$bold'}
            fontSize={'$lg'}
            textTransform="capitalize">
            {data?.user?.coach?.firstName}
          </Text>
          <Text
            color="$black"
            mt={'$2'}
            fontFamily="Poppins"
            fontWeight={'$normal'}
            fontSize={'$md'}>
            {data?.user?.coach?.email}
          </Text>
        </VStack>
        <Divider bg={'#F5F7FD'} mb={'$4'} />
        <HTMLView value={he.decode(data?.user?.coach?.biography)} />
      </Box>
    );
  };

  const selectImage = () => {
    setIsLoading(true);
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
          const userId = data?.user?.id;
          uploadProfileImage({
            file: response.assets[0],
            userId: userId,
          });
        }
      },
    );
  };

  return (
    <Box flex={1} bg={'#DBE2FF'}>
      <Image
        source={require('../assets/profile_vector.png')}
        width={200}
        height={150}
        alt={'vector'}
        position="absolute"
        top={0}
        left={-20}
      />
      <Box flex={1}>
        <SafeAreaView style={styles.flex}>
          <HStack m={'$4'} justifyContent={'flex-end'}>
            <Button variant="link" onPress={logout}>
              <ButtonText
                fontFamily="Poppins-Bold"
                fontWeight={'$bold'}
                color="$black">
                Logout
              </ButtonText>
            </Button>
          </HStack>
          <VStack justifyContent="center" alignItems="center" mb={'$4'}>
            <Box position="relative">
              <ProfileSVG />
              <Box position="absolute" right={0} bottom={0} left={5} top={5}>
                <Pressable
                  bg="$white"
                  width={137}
                  height={137}
                  borderColor="$white"
                  borderWidth={2}
                  borderRadius={70}
                  justifyContent="center"
                  alignItems="center">
                  {isLoading ? (
                    <Spinner size={'large'} />
                  ) : image ? (
                    <Image
                      size={'xl'}
                      borderRadius={100}
                      source={{
                        uri: image,
                      }}
                      alt={'profile'}
                    />
                  ) : (
                    <Image
                      size={'xl'}
                      borderRadius={100}
                      source={require('../assets/userAvatar.png')}
                      alt={'profile'}
                    />
                  )}
                </Pressable>
              </Box>
              <Pressable
                position="absolute"
                bottom={10}
                right={0}
                bg={'$white'}
                p={'$2'}
                borderRadius={'$full'}
                onPress={selectImage}>
                <EditSVG />
              </Pressable>
            </Box>
            <Text
              color="$black"
              mt={'$4'}
              fontFamily="Poppins-Bold"
              fontWeight={'$bold'}
              fontSize={'$lg'}
              textTransform="capitalize">
              {data.user.firstName}
            </Text>
            <Text
              color="$black"
              mt={'$2'}
              fontFamily="Poppins"
              fontWeight={'$normal'}
              fontSize={'$md'}>
              {data.user.email}
            </Text>
          </VStack>
          <VStack
            bg={'$white'}
            flex={1}
            px={'$10'}
            pt={'$10'}
            borderTopLeftRadius={35}
            borderTopRightRadius={35}>
            <ScrollView
              contentContainerStyle={styles.flexGrow}
              showsVerticalScrollIndicator={false}>
              {data?.user?.role === 'CLIENT' ? (
                <HStack justifyContent="space-between" alignItems="center">
                  <HStack alignItems="center" space={'sm'}>
                    <Box
                      w={38}
                      h={38}
                      bg={'#F4F7FF'}
                      justifyContent="center"
                      alignItems="center"
                      borderRadius={'$full'}>
                      <Image
                        source={require('../assets/coach.png')}
                        w={'$5'}
                        h={'$5'}
                        alt={'coach'}
                      />
                    </Box>
                    <Text
                      fontFamily="Poppins-Bold"
                      fontWeight={'$bold'}
                      fontSize={'$md'}
                      color="$black">
                      Coach
                    </Text>
                  </HStack>
                  <Pressable
                    w={38}
                    h={38}
                    bg={'#F4F7FF'}
                    justifyContent="center"
                    alignItems="center"
                    borderRadius={'$full'}
                    onPress={onOpen}>
                    {data?.user?.coach ? <PassVisibleSVG /> : <PassHiddenSVG />}
                  </Pressable>
                </HStack>
              ) : null}
              <Divider bg={'#F5F7FD'} my={'$4'} />
              <HStack justifyContent="space-between" alignItems="center">
                <HStack alignItems="center" space={'sm'}>
                  <Box
                    w={38}
                    h={38}
                    bg={'#F4F7FF'}
                    justifyContent="center"
                    alignItems="center"
                    borderRadius={'$full'}>
                    <BuildingSVG width={18} height={18} />
                  </Box>
                  <Text
                    fontFamily="Poppins"
                    fontWeight={'$normal'}
                    fontSize={'$md'}
                    color="$black">
                    Resources
                  </Text>
                </HStack>
                <Pressable>
                  <ChevronRightIcon color={'#878B99'} size={'lg'} />
                </Pressable>
              </HStack>
              <Divider bg={'#F5F7FD'} my={'$4'} />
              <HStack justifyContent="space-between" alignItems="center">
                <HStack alignItems="center" space={'sm'}>
                  <Box
                    w={38}
                    h={38}
                    bg={'#F4F7FF'}
                    justifyContent="center"
                    alignItems="center"
                    borderRadius={'$full'}>
                    <NoteBookSVG />
                  </Box>
                  <Text
                    fontFamily="Poppins"
                    fontWeight={'$normal'}
                    fontSize={'$md'}
                    color="$black">
                    Notebook
                  </Text>
                </HStack>
                <Pressable>
                  <ChevronRightIcon color={'#878B99'} size={'lg'} />
                </Pressable>
              </HStack>
              <Divider bg={'#F5F7FD'} my={'$4'} />
              <HStack justifyContent="space-between" alignItems="center">
                <HStack alignItems="center" space={'sm'}>
                  <Box
                    w={38}
                    h={38}
                    bg={'#F4F7FF'}
                    justifyContent="center"
                    alignItems="center"
                    borderRadius={'$full'}>
                    <BuildingSVG width={18} height={18} />
                  </Box>
                  <Text
                    fontFamily="Poppins"
                    fontWeight={'$normal'}
                    fontSize={'$md'}
                    color="$black">
                    Company
                  </Text>
                </HStack>
                <Pressable>
                  <ChevronRightIcon color={'#878B99'} size={'lg'} />
                </Pressable>
              </HStack>
              <Divider bg={'#F5F7FD'} my={'$4'} />
              <HStack
                justifyContent="space-between"
                alignItems="center"
                mb={'$4'}>
                <HStack alignItems="center" space={'sm'}>
                  <Box
                    w={38}
                    h={38}
                    bg={'#F4F7FF'}
                    justifyContent="center"
                    alignItems="center"
                    borderRadius={'$full'}>
                    <PeopleSVG width={18} height={18} />
                  </Box>
                  <Text
                    fontFamily="Poppins"
                    fontWeight={'$normal'}
                    fontSize={'$md'}
                    color="$black">
                    Department
                  </Text>
                </HStack>
                <Pressable>
                  <ChevronRightIcon color={'#878B99'} size={'lg'} />
                </Pressable>
              </HStack>
            </ScrollView>
          </VStack>
        </SafeAreaView>
      </Box>
      {data?.user?.coach ? (
        <CustomModal isOpen={isOpen} onClose={onClose}>
          {modalBody()}
        </CustomModal>
      ) : null}
    </Box>
  );
};
