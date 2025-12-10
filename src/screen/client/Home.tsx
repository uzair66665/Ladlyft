/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react-hooks/exhaustive-deps */
import React, {useState, useEffect} from 'react';
import {
  Box,
  Text,
  HStack,
  Heading,
  VStack,
  Button,
  ButtonText,
  useToast,
  Pressable,
  ImageBackground,
  Divider,
} from '@gluestack-ui/themed';
import {KeyboardAvoidingView, Platform, SafeAreaView} from 'react-native';
import {TabView, SceneMap} from 'react-native-tab-view';
import {startCase} from 'lodash';

import {styles} from '../../styles/index.style';
import {Actions, CustomModal, Dashboard, Leadlyft} from '../../components';
import {useGetUserQuery} from '../../feature/authApi';
import {useGetQuoteOfTheDayQuery} from '../../feature/quoteApi';
import {ToastMessage} from '../../components/ToastMessage';
import {useDisclose} from '../../hooks';
import {UserAvatar} from '../../components/UserAvatar';
import {UserMenu} from '../../components/UserMenu';
const capitalizeSentences = (text: string): string => {
  // Split the text into sentences
  const sentences = text.split(/(?<=\.)\s*/);

  // Capitalize the first letter of each sentence
  const capitalizedSentences = sentences.map(sentence => {
    if (sentence.trim().length === 0) {
      return sentence;
    } // Handle empty sentences
    return sentence.charAt(0).toUpperCase() + sentence.slice(1);
  });

  // Recombine the sentences
  return capitalizedSentences.join(' ');
};

export const Home = () => {
  const [index, setIndex] = useState(0);
  const Toast = useToast();
  const [routes] = useState([
    {key: 'dashboard', title: 'Dashboard'},
    {key: 'leadlyft', title: 'Leadlyft'},
    {key: 'actions', title: 'Insights'},
  ]);
  const {isOpen, onClose, onOpen} = useDisclose();

  const {data, error} = useGetUserQuery<any>();
  const {data: quote, error: quoteError} = useGetQuoteOfTheDayQuery<any>();

  useEffect(() => {
    if (error || quoteError) {
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage
            message={`${error?.data?.message}` || quoteError?.error?.message}
            status={'error'}
          />
        ),
      });
    }
  }, [error, quoteError]);

  const renderScene = SceneMap({
    leadlyft: () => <Leadlyft user={data?.user} />,
    dashboard: Dashboard,
    actions: Actions,
  });

  const renderTabBar = (props: any) => {
    return (
      <HStack>
        {props.navigationState.routes.map((route: any, i: any) => {
          const color = index === i ? '#F35B2F' : '#545454';
          const borderColor = index === i ? '#F35B2F' : '#ede6e5';

          return (
            <Box
              key={i}
              borderBottomWidth="$2"
              borderColor={borderColor}
              flex={1}>
              <Button
                bg={'transparent'}
                onPress={() => {
                  setIndex(i);
                }}
                size={'xs'}>
                <ButtonText
                  color={color}
                  fontFamily="Poppins"
                  fontWeight={index === i ? '$medium' : '$normal'}>
                  {route.title}
                </ButtonText>
              </Button>
            </Box>
          );
        })}
      </HStack>
    );
  };

  const quoteBody = (mode: string, divider: boolean) => {
    return (
      <Box>
        <Text
          fontFamily="Poppins"
          fontWeight={'$normal'}
          color={mode !== 'light' ? '$black' : '$white'}
          textAlign="center">
          {quote ? `❝${capitalizeSentences(quote.quote)} ❞` : 'Loading...'}
        </Text>
        {divider && <Divider mt={'$4'} bg={'#f4f7fc'} />}
        {quote && (
          <Text
            textAlign={'right'}
            mt={'$2'}
            color={mode !== 'light' ? '$black' : '$white'}
            fontFamily="Poppins-BoldItalic"
            fontWeight={'$bold'}
            fontStyle={'italic'}>
            ~ {startCase(quote?.author)}
          </Text>
        )}
      </Box>
    );
  };

  return (
  <KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS ==='ios' ? 'padding' : 'height'}>
      <Box flex={1} bg={'#F8F9FF'} p={'$6'}>
      <SafeAreaView style={styles.flex}>
        <HStack justifyContent="space-between" alignItems="center">
          <HStack alignItems="center" space={'sm'}>
            <Heading
              color="$black"
              fontFamily="Poppins"
              fontWeight={'$normal'}
              fontSize={20}
              lineHeight={24}>
              Hello,
            </Heading>
            <Heading
              color="$black"
              fontFamily="Poppins-Bold"
              textTransform="capitalize"
              fontWeight={'$bold'}
              fontSize={20}
              lineHeight={24}>
              {data ? `${data?.user?.firstName}!` : 'User!'}
            </Heading>
          </HStack>
          <UserMenu />
          <UserAvatar data={data} />
        </HStack>
        <Pressable onPress={onOpen}>
          <VStack alignItems="center">
            <Box
              bg={'#385FF9'}
              mt={'$5'}
              w={'100%'}
              h={'auto'}
              borderRadius={20}
              p={'$4'}>
              <ImageBackground
                w={'$full'}
                source={require('../../assets/quote.png')}>
                {quoteBody('light', false)}
              </ImageBackground>
            </Box>
            <Box
              height={'$3'}
              bg={'#d1dbff'}
              width={300}
              borderBottomLeftRadius={20}
              borderBottomRightRadius={20}
            />
            <Box
              height={'$3'}
              bg={'#e7ecff'}
              width={270}
              borderBottomLeftRadius={20}
              borderBottomRightRadius={20}
            />
          </VStack>
        </Pressable>
        <Box flex={1} mt={'$3'}>
          <TabView
            navigationState={{index, routes}}
            renderScene={renderScene}
            renderTabBar={renderTabBar}
            onIndexChange={setIndex}
            swipeEnabled={false}
          />
        </Box>
        <CustomModal isOpen={isOpen} onClose={onClose}>
          {quoteBody('dark', true)}
        </CustomModal>
      </SafeAreaView>
    </Box>
  </KeyboardAvoidingView>
  );
};
