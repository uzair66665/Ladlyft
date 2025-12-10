import React, {useEffect, useState} from 'react';
import {
  Box,
  Button,
  ButtonText,
  HStack,
  Spinner,
  Switch,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import {SafeAreaView, ScrollView} from 'react-native';
import {styles} from '../../styles/index.style';
import {UserAvatar} from '../../components/UserAvatar';
import {useGetUserQuery} from '../../feature/authApi';
import {
  useGetClientPerformanceMutation,
  useLazyGetLeadLyftCategoriesQuery,
  useToggleLeadLyftFavoriteMutation,
} from '../../feature/leadLyftApi';
import {getScoreColor} from '../../utils';
import {CategoryCard} from '../../components/Toolbox/CategoryCard';
import {LeadlyftCard} from '../../components/Toolbox/LeadlyftCard';

export const Toolbox = () => {
  const {data: user} = useGetUserQuery<any>();

  const [getCategories, {data: categories}] =
    useLazyGetLeadLyftCategoriesQuery<any>();

  const [getClientPerformance, {isLoading, isSuccess, data}] =
    useGetClientPerformanceMutation<any>();

  const [toggleLeadLyftFavorite, {isLoading: isFavLoading, isError, error, isSuccess: isToogleSucess}] = useToggleLeadLyftFavoriteMutation()

  const [filters, setFilters] = useState({
    category: '',
    duration: '',
    startDate: '',
    endDate: '',
    range: '',
    favoritesOnly: false,
  });

  const [state, setState] = useState({
    stats: [], // represents aggregate
    overAllStats: {
      // overAllStats represents summary in response of api
      dangerCount: 0, // represents values in red
      warningCount: 0, // represents values in yellow
      goodCount: 0, // represents values in green
    },
    leadLyftsData: {},
  });

  const scoreFilter = [
    {text: '1 - 2', color: 'red', colorCode: '#FF8D6C'},
    {text: '4 - 7', color: 'yellow', colorCode: '#F6980A'},
    {text: '8 - 9', color: 'green', colorCode: '#4ECF2E'},
  ];


  const durationFilter = [{text:'All Time', value:'all-time'}, {text:'YTD', value:'yearly'}, {text:'Last 7 Days', value:'weekly'}];

  useEffect(() => {
    if (user?.user?.id) {
      getCategories({id: user?.user?.id});
    }
  }, [categories]);

  useEffect(() => {
    getClientPerformance(filters);
  }, [filters]);

  useEffect(() => {
    if (!isLoading) {
      if (isSuccess) {
        setState({
          stats: data?.aggregatedData?.map((data: any, index: number) => ({
            category: data[0]?.category,
            dangerCount: data[0]?.redCount,
            warningCount: data[0]?.yellowCount,
            goodCount: data[0]?.greenCount,
          })),
          overAllStats: {
            dangerCount: data?.summary?.redCount,
            warningCount: data?.summary?.yellowCount,
            goodCount: data?.summary?.greenCount,
          },
          leadLyftsData: data?.leadLyftByCategory,
        });
      }
    }
  }, [data, isLoading]);

  const toggleFavourite = async (id: number, favourite: boolean) => {
    await toggleLeadLyftFavorite({id: id, favourite: !favourite});

    if(isSuccess){
      getClientPerformance(filters);
    }
  }

  const onFilterClick = (filterType: string, filterValue: string) => {
    if (filterType === 'category') {
      setFilters(prevFilters => ({
        ...prevFilters,
        category: prevFilters.category === filterValue ? '' : filterValue,
      }));
    }

    if (filterType === 'score') {
      setFilters(prevFilters => ({
        ...prevFilters,
        range: prevFilters.range === filterValue ? '' : filterValue,
      }));
    }

    if (filterType === 'duration') {
      setFilters(prevFilters => ({
        ...prevFilters,
        duration: prevFilters.duration === filterValue ? '' : filterValue,
      }));
    }
  };

  return (
    <SafeAreaView style={{backgroundColor: '#f8f9ff', flex: 1}}>
      <Box flex={1} p="$3">
        <HStack justifyContent="flex-end" alignItems="center">
          <UserAvatar data={user} />
        </HStack>
        <HStack justifyContent="flex-end" alignItems="center" mt={'$3'}>
                  <HStack alignItems="center" space={'sm'}>
                    <Text
                      fontFamily="Poppins-Light"
                      fontWeight={'$normal'}
                      color="#363636">
                      Show Only Favourites
                    </Text>
                    <Switch
                      size="sm"
                      value={filters.favoritesOnly}
                      onToggle={(value)=> setFilters((prevFilters) => ({
                        ...prevFilters,
                        favoritesOnly: !filters.favoritesOnly,
                      }))}
                    />
                  </HStack>
                </HStack>
        <ScrollView
          contentContainerStyle={styles.flexGrow}
          showsVerticalScrollIndicator={false}>
          <VStack space="lg" p="$1">
            <Text
              fontFamily="Poppins"
              fontWeight={'$bold'}
              color={'$black'}
              fontSize={'$lg'}>
              Category
            </Text>
            <Box flex={1} flexDirection="row" flexWrap="wrap" gap={'$2'}>
              {categories?.map((i: any, key: number) => (
                <Button
                  key={key}
                  bg="$backgroundDark0"
                  borderWidth={'$1'}
                  borderColor="#E8EBF5"
                  borderRadius={9}
                  $active-opacity={0.5}
                  onPress={() => onFilterClick('category', i.leadLyftCatName)}
                  >
                  <ButtonText
                    fontFamily="Poppins"
                    fontWeight={400}
                    color="black"
                    textTransform="capitalize">
                    {i.leadLyftCatName}
                  </ButtonText>
                </Button>
              ))}
            </Box>
            <Text
              fontFamily="Poppins"
              fontWeight={'$bold'}
              color={'$black'}
              fontSize={'$lg'}>
              Score
            </Text>
            <Box flex={1} flexDirection="row" flexWrap="wrap" gap={'$2'}>
              {scoreFilter.map((i, key) => (
                <Button
                  key={key}
                  bg="$backgroundDark0"
                  borderWidth={'$1'}
                  borderColor="#E8EBF5"
                  $active-opacity={0.5}
                  borderRadius={9}>
                  <ButtonText fontFamily="Poppins" color={i.colorCode}  onPress={() => onFilterClick('score', i.color)}>
                    {i.text}
                  </ButtonText>
                </Button>
              ))}
            </Box>
            <Text
              fontFamily="Poppins"
              fontWeight={'$bold'}
              color={'$black'}
              fontSize={'$lg'}>
              Time
            </Text>
            <Box flex={1} flexDirection="row" flexWrap="wrap" gap={'$2'}>
              {durationFilter.map((i, key) => (
                <Button
                  key={key}
                  bg="$backgroundDark0"
                  borderWidth={'$1'}
                  borderColor="#E8EBF5"
                  borderRadius={9}
                  $active-opacity={0.5}
                  onPress={() => onFilterClick('duration', i.value)}>
                  <ButtonText fontFamily="Poppins" color="black"  fontWeight={400}>
                    {i.text}
                  </ButtonText>
                </Button>
              ))}
            </Box>
            {isLoading ? (
              <Spinner color="$amber600" />
            ) : (
              <VStack gap='$2'>
                <Box bg="$white" p="$3" borderRadius={12}>
                <Box
                  flex={1}
                  justifyContent="center"
                  flexDirection="row"
                  flexWrap="wrap"
                  gap={'$2'}>
                  {state.stats.map((item, key) => (
                    <CategoryCard key={key} stats={item} />
                  ))}
                </Box>

                <HStack
                  justifyContent="space-around"
                  px="$4"
                  borderWidth={1}
                  borderColor="#E8ECFF"
                  p="$2"
                  borderRadius={10}>
                  <Box
                    justifyContent="center"
                    alignItems="center"
                    bg={getScoreColor('dangerCount').color}
                    borderRadius={25}
                    w={50}
                    h={50}>
                    <Text fontSize="$lg" fontFamily="Poppins" color="$white">
                      {state.overAllStats.dangerCount}
                    </Text>
                  </Box>
                  <Box
                    justifyContent="center"
                    alignItems="center"
                    bg={getScoreColor('warningCount').color}
                    borderRadius={25}
                    w={50}
                    h={50}>
                    <Text fontSize="$lg" fontFamily="Poppins" color="$white">
                      {state.overAllStats.warningCount}
                    </Text>
                  </Box>
                  <Box
                    justifyContent="center"
                    alignItems="center"
                    bg={getScoreColor('goodCount').color}
                    borderRadius={25}
                    w={50}
                    h={50}>
                    <Text fontSize="$lg" fontFamily="Poppins" color="$white">
                      {state.overAllStats.goodCount}
                    </Text>
                  </Box>
                </HStack>
              </Box>
                 <LeadlyftCard data={state.leadLyftsData} toggleFavourite={toggleFavourite} />
                 </VStack>
            )}
          </VStack>
        </ScrollView>
      </Box>
    </SafeAreaView>
  );
};
