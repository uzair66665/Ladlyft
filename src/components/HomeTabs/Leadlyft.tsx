/* eslint-disable react-hooks/exhaustive-deps */
import React, {useState, useEffect, useMemo} from 'react';
import {
  Box,
  HStack,
  Select,
  SelectBackdrop,
  SelectContent,
  SelectInput,
  SelectItem,
  SelectPortal,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectTrigger,
  Icon,
  ChevronDownIcon,
  ScrollView,
  Checkbox,
  CheckboxIndicator,
  CheckboxIcon,
  CheckboxLabel,
  CircleIcon,
  Pressable,
  Text,
  useToast,
  Spinner,
} from '@gluestack-ui/themed';
import {Dimensions} from 'react-native';
import {LineChart} from 'react-native-chart-kit-chz';
import DateTimePicker from 'react-native-ui-datepicker';
import moment from 'moment';

import {styles} from '../../styles/index.style';
import {useDisclose} from '../../hooks';
import {
  useLazyGetClientLeadLyftQuery,
  useLazyGetLeadLyftCategoriesQuery,
} from '../../feature/leadLyftApi';
import {ToastMessage} from '../ToastMessage';
import {getColor, getLabelInterval} from '../../utils';
import {CustomButton} from '../CustomButton';

const screenWidth = Dimensions.get('window').width;

export const Leadlyft = ({user}: any) => {
  const {isOpen, onClose, onToggle} = useDisclose();
  const Toast = useToast();
  const [date, setDate] = useState({startDate: null, endDate: null});
  const [mode, setMode] = useState('yearly');
  const [selectedCat, setSelectedCat] = useState<any[]>([]);

  const [getCategories, {data: categories, error}] =
    useLazyGetLeadLyftCategoriesQuery<any>();
  const [getClientLeadLyft, {data: leadLyft, isLoading, error: leadLyftError}] =
    useLazyGetClientLeadLyftQuery<any>();

  useEffect(() => {
    if (error || leadLyftError) {
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage
            message={`${error?.data?.message}` || leadLyftError?.data?.message}
            status={'error'}
          />
        ),
      });
    }
  }, [error, leadLyftError]);

  useEffect(() => {
    if (user && user.id) {
      getCategories({id: user.id});
      getClientLeadLyft({
        params: `duration=${mode}`,
      });
    } else {
      return;
    }
  }, [user]);

  useEffect(() => {
    if (leadLyft?.length) {
      const cats = leadLyft.map((data: any) => data.leadLyftCategory.id);
      const uniqueCategories = [...new Set(cats)];
      setSelectedCat(uniqueCategories);
    }
  }, [leadLyft?.length]);

  const handleDateChange = () => {
    setMode('yearly');
    getClientLeadLyft({
      params: `startDate=${moment(`${date.startDate}`).format(
        'YYYY-MM-DD',
      )}&endDate=${moment(`${date.endDate}`).format('YYYY-MM-DD')}`,
    });
    onClose();
  };

  const handleModeChange = (value: string) => {
    setDate({startDate: null, endDate: null});
    setMode(value);
    getClientLeadLyft({
      params: `duration=${value}`,
    });
  };

  const getMode = () => {
    if (date.startDate) {
      return 'custom';
    } else {
      return mode;
    }
  };

  const data = useMemo(() => {
    if (!leadLyft || leadLyft.length === 0) {
      return {labels: [], datasets: []};
    }

    const modeInterval = getMode();

    const interval = getLabelInterval(modeInterval, date);

    const labels = leadLyft.map((lead: any, index: number) =>
      index % interval === 0 ? moment(lead.createdAt).format('MM/DD') : '',
    );

    const datasets = (selectedCat || []).map((cat: any, index: number) => {
      const categoryData = leadLyft
        .filter((value: any) => value.leadLyftCatId === cat)
        .map((lead: any) => lead.leadLyftScore);

      if (categoryData.length > 0) {
        const color = getColor(
          categories &&
            categories.find((category: any) => category.id === cat)
              .leadLyftCatName,
        );
        return {
          data: categoryData,
          amount: categoryData,
          currency: 'Score',
          color: color,
          id: index + 1,
        };
      } else {
        return null; // Return null for categories with no data
      }
    });

    // Filter out null datasets (those with no data)
    const validDatasets = datasets.filter(dataset => dataset !== null);

    return {labels, datasets: validDatasets};
  }, [leadLyft, selectedCat, categories]);

  return (
    <Box flex={1} bg={'#f8f9ff'}>
      <ScrollView
        contentContainerStyle={styles.flexGrow}
        showsVerticalScrollIndicator={false}>
        <HStack mt={'$4'} space="sm" alignItems="center">
          <Box
            w={'48%'}
            borderColor="#E3E9FF"
            borderWidth={1}
            borderRadius={12}
            position="relative">
            <Pressable
              bg={'$white'}
              borderRadius={12}
              h={42}
              p={'$2.5'}
              onPress={onToggle}>
              <Text color="$black" fontFamily="Poppins" fontSize={'$sm'}>
                {date.startDate
                  ? `${moment(date.startDate).format('YYYY-MM-DD')} to ${moment(
                      date.endDate,
                    ).format('YYYY-MM-DD')}`
                  : 'Select Range'}
              </Text>
            </Pressable>
            {isOpen && (
              <Box
                position="absolute"
                bg={'$white'}
                top={'$12'}
                w={320}
                p={'$3'}
                borderRadius={20}
                zIndex={1000}>
                <Box alignSelf="flex-end">
                  <CustomButton
                    handleSubmit={handleDateChange}
                    isLoading={false}
                    title={'Search'}
                  />
                </Box>
                <DateTimePicker
                  mode="range"
                  startDate={date.startDate}
                  endDate={date.endDate}
                  onChange={(params: any) => setDate(params)}
                  selectedItemColor={'#F35B2F'}
                />
              </Box>
            )}
          </Box>
          <Select
            w={'48%'}
            initialLabel={'Yearly'}
            selectedValue={mode}
            onValueChange={handleModeChange}>
            <SelectTrigger
              variant="outline"
              size="md"
              bg={'$white'}
              borderColor="#E3E9FF"
              borderRadius={12}
              height={44}>
              <SelectInput placeholder="Select option" />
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
        </HStack>
        <Box bg={'$white'} borderRadius={20} p={'$4'} mt={'$3'} zIndex={-10}>
          <HStack space={'3xl'} flexWrap="wrap" alignItems="center">
            {leadLyft &&
              leadLyft
                .map((value: any) => value.leadLyftCategory)
                .filter(
                  (category: any, index: any, self: any) =>
                    index === self.findIndex((c: any) => c.id === category.id),
                )
                .map((category: any, index: any) => (
                  <Checkbox
                    value=""
                    size="md"
                    key={index}
                    isChecked={selectedCat.includes(category.id)}
                    onChange={() => {
                      if (selectedCat.includes(category.id)) {
                        setSelectedCat(prev =>
                          prev.filter(cat => cat !== category.id),
                        );
                      } else {
                        setSelectedCat(prev => [...prev, category.id]);
                      }
                    }}>
                    <CheckboxIndicator
                      mr="$2"
                      borderColor={getColor(category.leadLyftCatName)}
                      borderRadius={'$full'}
                      bg={'$white'}>
                      <CheckboxIcon
                        as={CircleIcon}
                        size={'2xs'}
                        color={getColor(category.leadLyftCatName)}
                      />
                    </CheckboxIndicator>
                    <CheckboxLabel
                      color={
                        selectedCat.includes(category.id)
                          ? getColor(category.leadLyftCatName)
                          : '#686868'
                      }
                      fontFamily="Poppins"
                      fontWeight={400}
                      fontSize={'$sm'}
                      textTransform="capitalize">
                      {category.leadLyftCatName}
                    </CheckboxLabel>
                  </Checkbox>
                ))}
          </HStack>
          {isLoading ? (
            <Spinner color="$amber600" />
          ) : (
            <Box ml={'-$10'} mt={'$8'}>
              {data?.datasets?.length ? (
                <LineChart
                  data={data}
                  width={screenWidth - 40}
                  height={220}
                  onPointPress={(d: any) => {
                    console.log('chart_Data', d);
                  }}
                  selectedDotColor="#000"
                  chartConfig={{
                    fontFamily: 'Poppins',
                    color: 'black',
                    decimalPlaces: 1,
                  }}
                  bezier // Optional: Make the graph smoother
                />
              ) : (
                <Text
                  textAlign="center"
                  fontFamily="Poppins-Bold"
                  fontWeight={'$bold'}
                  color="$black"
                  ml={'$10'}
                  mb={'$8'}>
                  No Data Found
                </Text>
              )}
            </Box>
          )}
        </Box>
      </ScrollView>
    </Box>
  );
};
