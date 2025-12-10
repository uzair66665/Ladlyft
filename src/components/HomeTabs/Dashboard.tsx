/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Box,
  HStack,
  ScrollView,
  Spinner,
  useToast,
  VStack,
  Text,
  Divider,
  Pressable,
  Select,
  SelectTrigger,
  SelectPortal,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicatorWrapper,
  SelectDragIndicator,
  SelectItem,
  SelectInput,
  Icon,
  ChevronDownIcon,
} from '@gluestack-ui/themed';
import {Animated, useWindowDimensions, StyleSheet} from 'react-native';
import RenderHtml from 'react-native-render-html';
import LinearGradient from 'react-native-linear-gradient';
import he from 'he';
import Markdown from 'react-native-markdown-display';

import {useGetDashboardMutation} from '../../feature/leadLyftApi';
import {ToastMessage} from '../ToastMessage';
import {styles} from '../../styles/index.style';
import {KeyInsights} from '../../data/dashboard';
import {useGetUserQuery} from '../../feature/authApi';
import {getRandomMotivationalLine} from '../../utils/common';
import {useGetNewUpdatesQuery} from '../../feature/newUpdatesApi';
import DateTimePicker from 'react-native-ui-datepicker';
import {useDisclose} from '../../hooks';
import CalendarSVG from '../../assets/icons/Calendar';
import {hexToRgba} from '../../utils';
import {useNavigation} from '@react-navigation/native';



export const Dashboard = () => {
  const [getDashboard, {isLoading, isError, error, isSuccess, data}] =
    useGetDashboardMutation<any>();
  const {data: user} = useGetUserQuery<any>();
  const {data: updates} = useGetNewUpdatesQuery<any>({});
  const {isOpen, onToggle} = useDisclose();

  const {isOpen: isOpenWLi, onToggle: onToggleWli} = useDisclose();

  const {isOpen: isOpenClarity, onToggle: onToggleClarity} = useDisclose();

  const insights = user.user.insights;

  const [logResults, setLogResults] = useState<
    {
      categoryName: string;
      color: string;
      averageClarityScore: number;
      averageScore: number;
    }[]
  >([]);
  const [actionResults, setActionResults] = useState([]);
  const [overallLogAverage, setOverallLogAverage] = useState<{
    wliscore: string;
    wliclarity?: number;
  } | null>(null);
  const [overallActionAverage, setOverallActionAverage] = useState<{
    wliscore: string;
  } | null>(null);
  const [streak, setStreak] = useState(0);
  const [todayActions, setTodayActions] = useState([]);
  const [yesterdayActions, setYesterdayActions] = useState([]);
  const [lastTwodaysActions, setlastTwodaysActions] = useState([]);

  const [filters, setFilters] = useState({
    duration: '',
    startDate: null,
    endDate: null,
  });

  const navigation = useNavigation<any>();

  const maxValue = 30;
  const {width} = useWindowDimensions();

  useEffect(() => {
    if (user) {
      const payload = {
        userId: user?.user.id,
        ...filters,
      };
      getDashboard(payload);
    }
  }, [user, filters]);

  useEffect(() => {
    if (!isLoading) {
      if (isSuccess) {
        setLogResults(data.data.updatedLogResults || []);
        setActionResults(data.data.updatesActionResults || []);
        setOverallLogAverage(data.data.overallLogAverage || null);
        setOverallActionAverage(data.data.overallActionAverage || null);
        setStreak(data.data.streak ?? null);
        setTodayActions(data.data.action.todayActions || []);
        setYesterdayActions(data.data.action.yesterdayActions || []);
        setlastTwodaysActions(data.data.action.lastTwoDaysActions || []);
      } else if (isError) {
        console.debug('error', error);
      }
    }
  }, [isLoading, isError, data]);

  const remainingDays = maxValue - streak;

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prevFilters => {
      const updatedFilters = {
        ...prevFilters,
        [key]: value,
      };

      // Automatically call onFilterSubmit after filters are updated
      setFilters(updatedFilters);

      return updatedFilters;
    });
  };


  return (
    <Box flex={1} bg={'#f8f9ff'}>
      <ScrollView contentContainerStyle={styles.flexGrow} mt={'$5'}>
        {isLoading ? (
          <Spinner color="#F35B2F" />
        ) : (
          <VStack gap={'$4'}>
            <Box
              width={'$full'}
              borderRadius={15}
              bg={'$white'}
              p={'$3'}
              gap={'$3'}>
              <Text fontFamily="Poppins" fontSize={'$sm'}>
                Login Streak
              </Text>
              <HStack alignItems="center" gap="$2">
                <Text fontFamily="Poppins" fontSize={'$sm'} fontWeight="$bold">
                  {streak} {streak > 1 ? 'days' : 'day'}
                </Text>
                <VStack flex={1} gap="$1">
                  <Text fontFamily="Poppins" fontSize={'$xs'}>
                    {remainingDays} days until 30-day milestone!
                  </Text>
                  <Text fontFamily="Poppins" fontSize={'$xs'} color="#4ECF2E">
                    {getRandomMotivationalLine()}
                  </Text>
                </VStack>
              </HStack>
              <Divider
                w={'$full'}
                borderWidth={'$4'}
                borderColor={'#f8f9ff'}
                rounded="$lg"
              />
              <HStack alignItems="center" justifyContent="space-between">
                <Pressable
                  onPress={() =>
                    navigation.navigate('Main', {
                      screen: 'Logs',
                    })
                  }
                  $active-opacity={0.8}>
                  <LinearGradient
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    colors={['#F58222', '#EF4136']}
                    style={styles.dashboard_action_button}>
                    <Text fontFamily="Poppins" fontSize={'$xs'} color="$white">
                      New Logs
                    </Text>
                  </LinearGradient>
                </Pressable>

                <Pressable
                  onPress={() =>
                    navigation.navigate('Main', {
                      screen: 'Tasks',
                    })
                  }
                  $active-opacity={0.8}>
                  <LinearGradient
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    colors={['#F58222', '#EF4136']}
                    style={styles.dashboard_action_button}>
                    <Text fontFamily="Poppins" fontSize={'$xs'} color="$white">
                      Complete Action
                    </Text>
                  </LinearGradient>
                </Pressable>
                <Pressable  onPress={() =>
                    navigation.navigate('Main', {
                      screen: 'Playbook',
                    })
                  } $active-opacity={0.8}>
                  <LinearGradient
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    colors={['#F58222', '#EF4136']}
                    style={styles.dashboard_action_button}>
                    <Text fontFamily="Poppins" fontSize={'$xs'} color="$white">
                      Add Goal
                    </Text>
                  </LinearGradient>
                </Pressable>
              </HStack>
            </Box>
            <VStack gap="$2">
              <Box
                width={'$full'}
                borderRadius={15}
                bg={'$white'}
                p={'$3'}
                borderWidth={1}
                borderColor="#E3E9FF">
                <Pressable onPress={onToggle}>
                  <HStack justifyContent="space-between">
                    <Text fontFamily="Poppins" fontSize={'$sm'}>
                      Select Date Range
                    </Text>
                    <CalendarSVG color="#000000" />
                  </HStack>
                </Pressable>
              </Box>
              {isOpen && (
                <Animated.View>
                  <Box borderRadius={15} bg={'$white'}>
                    <DateTimePicker
                      mode="range"
                      selectedItemColor={'#F35B2F'}
                      startDate={filters.startDate}
                      endDate={filters.endDate}
                      onChange={(params: any) => setFilters(params)}
                    />
                  </Box>
                </Animated.View>
              )}
            </VStack>

            <Select
              w={'$full'}
              selectedValue={filters.duration}
              onValueChange={e => handleFilterChange('duration', e)}>
              <SelectTrigger
                variant="outline"
                size="md"
                bg={'$white'}
                borderColor="#E3E9FF"
                borderRadius={12}
                height={44}>
                <SelectInput
                  placeholder="Select duration"
                  fontFamily="Poppins"
                  fontSize="$sm"
                />
                <Icon as={ChevronDownIcon} mr={'$3'} />
              </SelectTrigger>
              <SelectPortal>
                <SelectBackdrop />
                <SelectContent>
                  <SelectDragIndicatorWrapper>
                    <SelectDragIndicator />
                  </SelectDragIndicatorWrapper>
                  <SelectItem label="Daily" value="daily" />
                  <SelectItem label="Weekly" value="weekly" />
                  <SelectItem label="Monthly" value="monthly" />
                  <SelectItem label="Yearly" value="yearly" />
                </SelectContent>
              </SelectPortal>
            </Select>

            <Box
              width={'$full'}
              borderRadius={15}
              bg={'$white'}
              p={'$3'}
              gap={'$3'}>
              <VStack gap="$4">
                <Pressable
                  onPress={onToggleWli}
                  borderRadius={10}
                  bg={'$white'}
                  p={'$3'}
                  borderWidth={1}
                  borderColor="#E3E9FF"
                  flexDirection="row">
                  <Text fontFamily="Poppins" fontSize={'$sm'}>
                    WLI Score:{' '}
                  </Text>
                  <Text
                    fontFamily="Poppins"
                    fontSize={'$sm'}
                    fontWeight="$bold"
                    color="#F35B2F">
                    {overallLogAverage?.wliscore === 'NaN'
                      ? '0'
                      : overallLogAverage?.wliscore}
                    /10
                  </Text>
                </Pressable>
                {isOpenWLi && (
                  <Animated.View>
                    <Box
                      flex={1}
                      justifyContent="center"
                      flexDirection="row"
                      flexWrap="wrap"
                      gap={'$2'}>
                      {logResults.map((category, index) => (
                        <Box
                          key={index}
                          bg={'$white'}
                          width={'48%'}
                          p="$3"
                          gap="$3"
                          borderRadius={10}
                          bgColor={hexToRgba(category.color, 0.4)}>
                          <Text
                            fontFamily="Poppins"
                            fontSize={'$sm'}
                            textTransform="capitalize"
                            color="$black">
                            {category.categoryName}
                          </Text>
                          <Text
                            fontFamily="Poppins"
                            fontSize={'$sm'}
                            color="$black">
                            {category.averageScore} / 10
                          </Text>
                        </Box>
                      ))}
                    </Box>
                  </Animated.View>
                )}
                <Box
                  borderRadius={10}
                  bg={'$white'}
                  p={'$3'}
                  borderWidth={1}
                  borderColor="#E3E9FF"
                  flexDirection="row">
                  <Text fontFamily="Poppins" fontSize={'$sm'}>
                    Action Score:{' '}
                  </Text>
                  <Text
                    fontFamily="Poppins"
                    fontSize={'$sm'}
                    fontWeight="$bold"
                    color="#385FF9">
                    {overallActionAverage?.wliscore === 'NaN'
                      ? '0'
                      : overallActionAverage?.wliscore}
                    %
                  </Text>
                </Box>
                <Pressable
                  onPress={onToggleClarity}
                  borderRadius={10}
                  bg={'$white'}
                  p={'$3'}
                  borderWidth={1}
                  borderColor="#E3E9FF"
                  flexDirection="row">
                  <Text fontFamily="Poppins" fontSize={'$sm'}>
                    Clarity Score:{' '}
                  </Text>
                  <Text
                    fontFamily="Poppins"
                    fontSize={'$sm'}
                    fontWeight="$bold"
                    color="#4ECF2E">
                    {overallLogAverage?.wliclarity === null
                      ? '0'
                      : overallLogAverage?.wliclarity?.toFixed(2)}
                    /100{' '}
                  </Text>
                </Pressable>
                {isOpenClarity && (
                  <Animated.View>
                    <Box
                      flex={1}
                      justifyContent="center"
                      flexDirection="row"
                      flexWrap="wrap"
                      gap={'$2'}>
                      {logResults.map((category, index) => (
                        <Box
                          key={index}
                          bg={'$white'}
                          width={'48%'}
                          p="$3"
                          gap="$3"
                          borderRadius={10}
                          bgColor={hexToRgba(category.color, 0.4)}>
                          <Text
                            fontFamily="Poppins"
                            fontSize={'$sm'}
                            textTransform="capitalize"
                            color="$black">
                            {category.categoryName}
                          </Text>
                          <Text
                            fontFamily="Poppins"
                            fontSize={'$sm'}
                            color="$black">
                            {category.averageClarityScore?.toFixed(2)} /100
                          </Text>
                        </Box>
                      ))}
                    </Box>
                  </Animated.View>
                )}
              </VStack>
            </Box>

            <Box
              width={'$full'}
              borderRadius={15}
              bg={'$white'}
              p={'$3'}
              gap={'$3'}>
              <Markdown style={markdownStyles}>
                {insights}
              </Markdown>
            </Box>
            <Box
              width={'$full'}
              borderRadius={15}
              bg={'$white'}
              p={'$3'}
              gap={'$3'}>
              <Text fontFamily="Poppins" fontSize={'$sm'} fontWeight="$bold">
                Current Actions
              </Text>
              <Text
                fontFamily="Poppins"
                fontSize={'$sm'}
                italic
                textAlign="center">
                No Current Actions
              </Text>
            </Box>
            <Box
              width={'$full'}
              borderRadius={15}
              bg={'$white'}
              p={'$3'}
              gap={'$3'}>
              <Text fontFamily="Poppins" fontSize={'$sm'} fontWeight="$bold">
                Updates
              </Text>
              {updates ? (
                updates.map((item: any, index: number) => {
                  const source = item.description;
                  const decode = he.decode(source);
                  return (
                    <Box
                      key={index}
                      gap="$2"
                      borderColor="#EFF2F9"
                      borderWidth={1}
                      px="$3"
                      py="$4"
                      rounded="$lg">
                      <RenderHtml
                        enableCSSInlineProcessing={true}
                        source={{html: decode}}
                        contentWidth={width}
                      />
                    </Box>
                  );
                })
              ) : (
                <Text
                  fontFamily="Poppins"
                  fontSize={'$sm'}
                  italic
                  textAlign="center">
                  No Current Actions
                </Text>
              )}
            </Box>
            <Pressable
              onPress={() =>
                navigation.navigate('Main', {
                  screen: 'Playbook',
                })
              }
              $active-opacity={0.8}>
              <LinearGradient
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}
                colors={['#F58222', '#EF4136']}
                style={styles.dashboard_button}>
                <Text
                  fontFamily="Poppins"
                  textAlign="center"
                  fontSize={'$xs'}
                  color="$white">
                  View Playbook
                </Text>
              </LinearGradient>
            </Pressable>
          </VStack>
        )}
      </ScrollView>
    </Box>
  );
};

// ✅ Equivalent Styles for Markdown
const markdownStyles = StyleSheet.create({
  heading1: {
    textAlign: 'center',
    marginVertical: 10,
    fontWeight: 'bold',
    fontSize: 24,
  },
  heading2: {
    textAlign: 'center',
    marginVertical: 10,
    fontWeight: 'bold',
    fontSize: 20,
    color: 'orangered',
  },
  paragraph: {
    textAlign: 'left',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 10,
  },
  blockquote: {
    textAlign: 'center',
    fontStyle: 'italic',
    borderLeftWidth: 4,
    borderLeftColor: 'gray',
    paddingLeft: 10,
    marginVertical: 10,
  },
  strong: {
    fontWeight: 'bold',
  },
  listItem: {
    marginBottom: 5,
  },
});
