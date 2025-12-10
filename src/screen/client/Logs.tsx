/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react';
import {
  Box,
  Text,
  ScrollView,
  HStack,
  Button,
  ButtonText,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  FormControl,
  FormControlLabel,
  FormControlLabelText,
  Input,
  InputField,
  Pressable,
  CalendarDaysIcon,
  useToast,
} from '@gluestack-ui/themed';
import {SafeAreaView} from 'react-native';
import DateTimePicker from 'react-native-ui-datepicker';

import {styles} from '../../styles/index.style';
import {UserAvatar} from '../../components/UserAvatar';
import {useGetUserQuery} from '../../feature/authApi';
import {
  useAddLogsMutation,
  useLazyGetLeadLyftCategoriesQuery,
} from '../../feature/leadLyftApi';
import {CustomButton} from '../../components/CustomButton';
import {CustomModal} from '../../components';
import {useDisclose} from '../../hooks';
import {omit, startCase} from 'lodash';
import moment from 'moment';
import {ToastMessage} from '../../components/ToastMessage';

export const Logs = () => {
  const [sliderValue, setSliderValue] = useState<any>({});
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [logs, setLogs] = useState<any>([]);
  const {isOpen, onOpen, onClose} = useDisclose();
  const {isOpen: isDateOpen, onToggle} = useDisclose();
  const Toast = useToast();
  const [formFields, setFormFields] = useState<any>({
    reason: '',
    intention: '',
    dueDate: moment().toISOString(),
    privateNote: '',
  });
  const {data} = useGetUserQuery<any>();
  const [getCategories, {data: categories}] =
    useLazyGetLeadLyftCategoriesQuery<any>();
  const [addLogs, {data: logsData, isLoading, error}] =
    useAddLogsMutation<any>();

  useEffect(() => {
    if (error) {
      toastMessage(`${error?.data?.message}`, 'error');
    } else if (logsData) {
      toastMessage('Scores Added Successfully', 'success');
      setLogs([]);
      setSliderValue({});
    }
  }, [error, logsData]);

  useEffect(() => {
    getCategories({id: data?.user?.id});
  }, [data?.user?.id]);

  const handleOpenModal = (category: any) => {
    const newLogs = logs.find((log: any) => log.leadLyftCatId === category.id);
    setSelectedCategory(category);
    setFormFields(omit(newLogs, ['leadLyftCatId']));
    onOpen();
  };

  const handleChange = (key: string, value: any) => {
    setFormFields((prev: any) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = () => {
    setLogs((prev: any) => {
      const categoryIndex =
        prev &&
        prev.findIndex((log: any) => log.leadLyftCatId === selectedCategory.id);

      if (categoryIndex !== -1) {
        // Update existing category log with new form data
        const updatedLogs = [...prev];
        updatedLogs[categoryIndex] = {
          ...updatedLogs[categoryIndex],
          ...formFields,
          leadLyftScore: sliderValue[selectedCategory.id],
        };
        return updatedLogs;
      } else {
        // Add new category log
        return [
          ...prev,
          {
            leadLyftCatId: selectedCategory.id,
            ...formFields,
            leadLyftScore: sliderValue[selectedCategory.id],
            dueDate: formFields.dueDate
              ? formFields.dueDate
              : moment().toISOString(),
          },
        ];
      }
    });

    // Optionally reset formFields after submission
    setFormFields({
      reason: '',
      intention: '',
      dueDate: moment().toISOString(),
      privateNote: '',
    });

    onClose(); // Close modal
  };

  const toastMessage = (title: string, status: string) => {
    Toast.show({
      placement: 'top',
      render: () => <ToastMessage message={title} status={status} />,
    });
  };

  const modalBody = () => {
    const categoryName = startCase(selectedCategory.leadLyftCatName);
    return (
      <Box>
        <Text
          fontFamily="Poppins-Bold"
          fontWeight={'$semibold'}
          color="$black"
          fontSize={'$md'}>
          Add Today's {categoryName} score
        </Text>
        <FormControl isRequired mt={'$4'}>
          <FormControlLabel>
            <FormControlLabelText
              fontFamily="Poppins-Light"
              fontWeight={400}
              fontSize={'$sm'}
              color="#959595">
              Clarify the reason for this {categoryName} score
            </FormControlLabelText>
          </FormControlLabel>
          <Input borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              defaultValue={formFields.reason}
              onChangeText={value => handleChange('reason', value)}
            />
          </Input>
        </FormControl>
        <FormControl mt={'$4'}>
          <FormControlLabel>
            <FormControlLabelText
              fontFamily="Poppins-Light"
              fontWeight={400}
              fontSize={'$sm'}
              color="#959595">
              What intentional action will you take today to improve{' '}
              {categoryName} score?
            </FormControlLabelText>
          </FormControlLabel>
          <Input borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              defaultValue={formFields.intention}
              onChangeText={value => handleChange('intention', value)}
            />
          </Input>
        </FormControl>
        <FormControl mt={'$4'}>
          <FormControlLabel>
            <FormControlLabelText
              fontFamily="Poppins-Light"
              fontWeight={400}
              fontSize={'$sm'}
              color="#959595">
              Date Selection
            </FormControlLabelText>
          </FormControlLabel>
          <Pressable
            borderWidth={1}
            borderRadius={10}
            borderColor={'#e3e9ff'}
            p={'$3'}
            onPress={onToggle}>
            <HStack justifyContent="space-between" alignItems="center">
              <Text>{moment(formFields.dueDate).format('MM/DD/YYYY')}</Text>
              <CalendarDaysIcon />
            </HStack>
          </Pressable>
          {isDateOpen ? (
            <Box bg={'$white'} w={'100%'} p={'$3'} borderRadius={20}>
              <DateTimePicker
                mode="single"
                date={
                  formFields.dueDate ? new Date(formFields.dueDate) : new Date()
                }
                onChange={params => {
                  handleChange(
                    'dueDate',
                    moment(`${params?.date}`).toISOString(),
                  );
                  onToggle();
                }}
                selectedItemColor={'#F35B2F'}
              />
            </Box>
          ) : null}
        </FormControl>
        <FormControl isRequired mt={'$4'}>
          <FormControlLabel>
            <FormControlLabelText
              fontFamily="Poppins-Light"
              fontWeight={400}
              fontSize={'$sm'}
              color="#959595">
              Private note to coach
            </FormControlLabelText>
          </FormControlLabel>
          <Input borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              defaultValue={formFields.privateNote}
              onChangeText={value => handleChange('privateNote', value)}
            />
          </Input>
        </FormControl>
        <HStack justifyContent="space-between" alignItems="center" mt={'$4'}>
          <Button
            variant="outline"
            borderColor="#F35B2F"
            borderRadius={'$full'}
            onPress={onClose}>
            <ButtonText
              color="#F35B2F"
              fontFamily="Poppins-Light"
              fontWeight={400}>
              Cancel
            </ButtonText>
          </Button>
          <CustomButton
            handleSubmit={() => handleSubmit()}
            isLoading={false}
            title={
              logs.find((log: any) => log.leadLyftCatId === selectedCategory.id)
                ? 'Update'
                : 'Add'
            }
          />
        </HStack>
      </Box>
    );
  };

  return (
    <Box flex={1} bg={'#F8F9FF'} p={'$6'}>
      <SafeAreaView style={styles.flex}>
        <HStack justifyContent="flex-end" alignItems="center">
          <UserAvatar data={data} />
        </HStack>
        <ScrollView
          mt={'$4'}
          contentContainerStyle={styles.flexGrow}
          showsVerticalScrollIndicator={false}>
          <Box
            bg={'#385FF9'}
            width={'$full'}
            height={'$16'}
            borderRadius={16}
            justifyContent="center"
            alignItems="center">
            <Text
              color="$white"
              fontFamily="Poppins-Bold"
              fontWeight={500}
              fontSize={'$lg'}>
              Today's Log
            </Text>
          </Box>
          {categories &&
            categories.map((category: any, index: number) => (
              <Box
                bg={'$white'}
                borderWidth={1}
                borderColor={'#F9FAFF'}
                borderRadius={20}
                p={'$3'}
                key={index}
                mt={'$4'}>
                <HStack justifyContent="space-between" alignItems="center">
                  <Text
                    textTransform="capitalize"
                    color={'#363636'}
                    fontFamily="Poppins-Bold"
                    fontWeight={500}
                    fontSize={'$md'}>
                    {category.leadLyftCatName}
                  </Text>
                  <Button
                    variant={'outline'}
                    borderRadius={'$full'}
                    borderColor={
                      logs.find((log: any) => log.leadLyftCatId === category.id)
                        ? '#385FF9'
                        : '#FFD2C5'
                    }
                    backgroundColor={
                      logs.find((log: any) => log.leadLyftCatId === category.id)
                        ? '$white'
                        : '#FFF5F2'
                    }
                    isDisabled={!sliderValue[category.id]}
                    onPress={() => {
                      if (data?.user?.coach) {
                        handleOpenModal(category);
                      } else {
                        toastMessage(
                          'You can not use this feature until a coach is assigned to you. Please wait for an admin to assign you a coach. Thank you for your patience.',
                          'success',
                        );
                      }
                    }}>
                    <ButtonText
                      fontFamily="Poppins"
                      color={
                        logs.find(
                          (log: any) => log.leadLyftCatId === category.id,
                        )
                          ? '#385FF9'
                          : '#F35B2F'
                      }
                      fontWeight={'$normal'}>
                      {logs.find(
                        (log: any) => log.leadLyftCatId === category.id,
                      )
                        ? 'Update Clarification'
                        : 'Clarify'}
                    </ButtonText>
                  </Button>
                </HStack>
                <Box
                  borderWidth={1}
                  borderColor="#EFF2F9"
                  borderRadius={14}
                  mt={'$4'}
                  p={'$4'}>
                  <Slider
                    defaultValue={0}
                    size="md"
                    orientation="horizontal"
                    minValue={0}
                    maxValue={10}
                    value={sliderValue[category.id]}
                    onChange={value => {
                      setSliderValue((prev: any) => ({
                        ...prev,
                        [category.id]: value,
                      }));
                    }}>
                    <SliderTrack>
                      <SliderFilledTrack backgroundColor={'#385FF9'} />
                    </SliderTrack>
                    <SliderThumb
                      borderWidth={4}
                      borderColor="$white"
                      backgroundColor="#385FF9">
                      <Box position="absolute" bottom={-40} alignItems="center">
                        <Text color="$black">{sliderValue[category.id]}</Text>
                      </Box>
                    </SliderThumb>
                  </Slider>
                  <HStack
                    justifyContent="space-between"
                    alignItems="center"
                    mt={'$3'}>
                    <Text>0</Text>
                    <Text>10</Text>
                  </HStack>
                </Box>
              </Box>
            ))}
          <HStack justifyContent="center" mt={'$4'}>
            <CustomButton
              handleSubmit={() => {
                if (data?.user?.coach && logs.length > 0) {
                  addLogs(logs);
                } else if (logs.length <= 0) {
                  toastMessage('Please add reason against each score', 'error');
                } else {
                  toastMessage(
                    'You can not use this feature until a coach is assigned to you. Please wait for an admin to assign you a coach. Thank you for your patience.',
                    'success',
                  );
                }
              }}
              isLoading={isLoading}
              title={'Submit'}
            />
          </HStack>
        </ScrollView>
        {selectedCategory ? (
          <CustomModal isOpen={isOpen} onClose={onClose}>
            {modalBody()}
          </CustomModal>
        ) : null}
      </SafeAreaView>
    </Box>
  );
};
