import {
  Box,
  Button,
  ButtonText,
  Center,
  HStack,
  ImageBackground,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import {SafeAreaView} from 'react-native';
import {styles} from '../../styles/index.style';
import {UserAvatar} from '../../components/UserAvatar';
import {useGetUserQuery} from '../../feature/authApi';
import {SceneMap, TabView} from 'react-native-tab-view';
import {useState} from 'react';
import {
  GoalsTab,
  ProscratinationTab,
  TenByTenTab,
} from '../../components/PlaybookTabs';

export const Playbook = () => {
  const {data} = useGetUserQuery<any>();

  const [index, setIndex] = useState(0);
  const [routes] = useState([
    {key: 'goals', title: 'Goals'},
    {key: 'tenbyten', title: '10/10'},
    {key: 'procrastination', title: 'Procrastination Tasks'},
  ]);

  const quoteBody = (mode: string) => {
    return (
      <Box>
        <VStack space='md'>
          <Text
            fontFamily="Poppins"
            fontWeight={'$medium'}
            color={mode !== 'light' ? '$black' : '$white'}>
            Begin your journey
          </Text>
          <Text
            fontFamily="Poppins"
            fontWeight={'$normal'}
            fontSize={14}
            color={mode !== 'light' ? '$black' : '$white'}
            >
            Discover the path to personal and professional  growth
          </Text>
          <Button size='sm' variant='outline' borderColor='$white' alignSelf='flex-start' borderRadius={6}>
            <ButtonText fontFamily="Poppins"
            fontWeight={'$normal'}
            fontSize={14}
            color={mode !== 'light' ? '$black' : '$white'}>
                Start Now
            </ButtonText>
          </Button>
        </VStack>
      </Box>
    );
  };

  const renderScene = SceneMap({
    goals: GoalsTab,
    tenbyten: TenByTenTab,
    procrastination: ProscratinationTab,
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

  return (
    <SafeAreaView style={[styles.flex, {backgroundColor: '#f8f9ff'}]}>
      <Box flex={1} p="$6">
        <HStack justifyContent="flex-end" alignItems="center">
          <UserAvatar data={data} />
        </HStack>
        <Box>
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
                {quoteBody('light')}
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
        </Box>
        <Box flex={1} mt={'$3'}>
          <TabView
            navigationState={{index, routes}}
            renderScene={renderScene}
            renderTabBar={renderTabBar}
            onIndexChange={setIndex}
            swipeEnabled={false}
          />
        </Box>
      </Box>
    </SafeAreaView>
  );
};
