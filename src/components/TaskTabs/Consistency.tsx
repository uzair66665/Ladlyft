/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react';
import {
  AddIcon,
  Box,
  Button,
  ButtonIcon,
  ButtonText,
  Text,
  useToast,
  FormControl,
  FormControlLabel,
  FormControlLabelText,
  Input,
  InputField,
  HStack,
  Divider,
  ScrollView,
} from '@gluestack-ui/themed';

import {
  useAddConsistencyMutation,
  useDeleteConsistencyMutation,
  useEditConsistencyMutation,
  useRecordEntryMutation,
} from '../../feature/habitsApi';
import {ToastMessage} from '../ToastMessage';
import {useDisclose} from '../../hooks';
import {CustomModal} from '../CustomModal';
import {CustomButton} from '../CustomButton';
import EditGraySVG from '../../assets/icons/EditGray';
import ActionsSVG from '../../assets/icons/Actions';
import ArchiveSVG from '../../assets/icons/Archive';
import TrashSVG from '../../assets/icons/Trash';
import UnArchiveSVG from '../../assets/icons/UnArchive';
import {styles} from '../../styles/index.style';

export const Consistency = ({
  getHabits,
  habits,
  isLoading,
  error,
  toggle,
}: any) => {
  const Toast = useToast();
  const [name, setName] = useState<String>('');
  const [goal, setGoal] = useState<Number>(0);
  const [selectedHabit, setSelectedHabit] = useState<any>(null);
  const {isOpen, onClose, onOpen} = useDisclose();
  const {
    isOpen: isSettingOpen,
    onClose: onSettingClose,
    onOpen: onSettingOpen,
  } = useDisclose();
  const {
    isOpen: isDeleteOpen,
    onClose: onDeleteClose,
    onOpen: onDeleteOpen,
  } = useDisclose();
  const [
    addConsistency,
    {data: consistency, isLoading: isConsistency, error: consistencyError},
  ] = useAddConsistencyMutation<any>();
  const [
    editConsistency,
    {data: edit, isLoading: isEditLoading, error: editError},
  ] = useEditConsistencyMutation<any>();
  const [
    recordEntry,
    {data: recordEntryData, isLoading: isRecordEntry, error: recordEntryError},
  ] = useRecordEntryMutation<any>();
  const [
    deleteHabit,
    {data: deleteData, isLoading: isDelete, error: deleteError},
  ] = useDeleteConsistencyMutation<any>();

  const showToast = (title: string, status: string) => {
    Toast.show({
      placement: 'top',
      render: () => <ToastMessage message={title} status={status} />,
    });
  };

  // Trigger toasts when API mutations succeed
  useEffect(() => {
    if (consistency) {
      showToast('Habit Created Successfully', 'success');
      onClose();
    } else if (recordEntryData) {
      showToast('Habit Record Entered Successfully', 'success');
      onSettingClose();
      setSelectedHabit(null);
    } else if (edit) {
      showToast('Habit Updated Successfully', 'success');
      onClose();
      setSelectedHabit(null);
    } else if (deleteData) {
      showToast('Habit Deleted Successfully', 'success');
      onDeleteClose();
      setSelectedHabit(null);
    }
    // Trigger getHabits after a successful mutation
    if (consistency || recordEntryData || edit || deleteData) {
      getHabits({isArchived: toggle});
    }
  }, [consistency, recordEntryData, edit, deleteData]); // Add relevant dependencies to avoid re-triggering

  // Handle API errors with toasts
  useEffect(() => {
    if (error?.data?.message) {
      showToast(error?.data?.message, 'error');
    } else if (consistencyError?.data?.message) {
      showToast(consistencyError?.data?.message, 'error');
    } else if (recordEntryError?.data?.message) {
      showToast(recordEntryError?.data?.message, 'error');
    } else if (editError?.data?.message) {
      showToast(editError?.data?.message, 'error');
    } else if (deleteError?.data?.message) {
      showToast(deleteError?.data?.message, 'error');
    }
  }, [error, consistencyError, recordEntryError, editError, deleteError]); // Trigger only on error change

  const modalBody = () => {
    return (
      <Box flex={1}>
        <Text fontFamily="Poppins-Bold" fontWeight={'$bold'} color="#363636">
          {selectedHabit ? 'Update Consistency' : 'Add New Consistency'}
        </Text>
        <FormControl isRequired mt={'$4'}>
          <FormControlLabel>
            <FormControlLabelText
              fontFamily="Poppins-Light"
              fontWeight={400}
              fontSize={'$sm'}
              color="#959595">
              Consistency Name
            </FormControlLabelText>
          </FormControlLabel>
          <Input borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              defaultValue={`${name}`}
              onChangeText={value => setName(value)}
            />
          </Input>
        </FormControl>
        <FormControl isRequired mt={'$4'}>
          <FormControlLabel>
            <FormControlLabelText
              fontFamily="Poppins-Light"
              fontWeight={400}
              fontSize={'$sm'}
              color="#959595">
              Set Goal
            </FormControlLabelText>
          </FormControlLabel>
          <Input borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              defaultValue={`${goal}`}
              keyboardType={'number-pad'}
              onChangeText={value => setGoal(+value)}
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
            handleSubmit={() => {
              if (selectedHabit?.id) {
                editConsistency({
                  habitGoalSet: goal,
                  habitName: name,
                  id: selectedHabit?.id,
                });
              } else {
                addConsistency({
                  habitGoalSet: goal,
                  habitName: name,
                });
              }
            }}
            isLoading={isConsistency || isEditLoading}
            title={selectedHabit ? 'Update' : 'Add'}
          />
        </HStack>
      </Box>
    );
  };

  const settingModalBody = () => {
    return (
      <Box flex={1}>
        <Text fontFamily="Poppins-Bold" fontWeight={'$bold'} color="#363636">
          Record Today's entry
        </Text>
        <Text
          mt={'$4'}
          fontFamily="Poppins"
          fontWeight={'$normal'}
          color="#363636">
          Hit "Record Entry" button to record entry for{' '}
          {selectedHabit?.habitName}
        </Text>
        <HStack justifyContent="space-between" alignItems="center" mt={'$4'}>
          <Button
            variant="outline"
            borderColor="#F35B2F"
            borderRadius={'$full'}
            onPress={onSettingClose}>
            <ButtonText
              color="#F35B2F"
              fontFamily="Poppins-Light"
              fontWeight={400}>
              Cancel
            </ButtonText>
          </Button>
          <CustomButton
            handleSubmit={() => {
              recordEntry({
                id: selectedHabit?.id,
              });
            }}
            isLoading={isRecordEntry}
            title={'Record Entry'}
          />
        </HStack>
      </Box>
    );
  };

  const deleteModalBody = () => {
    return (
      <Box flex={1}>
        <Text fontFamily="Poppins-Bold" fontWeight={'$bold'} color="#363636">
          Confirm Delete
        </Text>
        <Text
          mt={'$4'}
          fontFamily="Poppins"
          fontWeight={'$normal'}
          color="#363636">
          Do you really want to delete {selectedHabit?.habitName}?
        </Text>
        <HStack justifyContent="space-between" alignItems="center" mt={'$4'}>
          <Button
            variant="outline"
            borderColor="#F35B2F"
            borderRadius={'$full'}
            onPress={onDeleteClose}>
            <ButtonText
              color="#F35B2F"
              fontFamily="Poppins-Light"
              fontWeight={400}>
              Cancel
            </ButtonText>
          </Button>
          <CustomButton
            handleSubmit={() => {
              deleteHabit({
                habitIds: [selectedHabit?.id],
              });
            }}
            isLoading={isDelete}
            title={'Confirm'}
          />
        </HStack>
      </Box>
    );
  };

  return (
    <Box flex={1} mt={'$4'}>
      <ScrollView
        contentContainerStyle={styles.flexGrow}
        showsVerticalScrollIndicator={false}>
        <Box bg={'$white'} p={'$4'} borderRadius={20}>
          {isLoading ? (
            <Text
              textAlign="center"
              fontFamily="Poppins-Light"
              fontWeight={'$normal'}
              color="#363636">
              Loading Data ....
            </Text>
          ) : (
            <Box
              borderWidth={1}
              borderColor="#eff2f8"
              borderRadius={20}
              p={'$4'}>
              {habits && !habits.length ? (
                <Text
                  textAlign="center"
                  fontFamily="Poppins-Light"
                  fontWeight={'$normal'}
                  color="#363636">
                  Consistency not available...
                </Text>
              ) : (
                <Box>
                  {habits?.map((habit: any, index: number) => (
                    <Box key={index}>
                      {index !== 0 ? (
                        <Divider bg={'#f4f7fc'} my={'$4'} />
                      ) : null}
                      <HStack
                        justifyContent="space-between"
                        alignItems="center"
                        flexWrap="wrap"
                        w={'$full'}>
                        <Text
                          fontFamily="Poppins"
                          fontWeight={'$normal'}
                          color="#363636">
                          {habit.habitName}{' '}
                          {habit.isArchived ? '(Archived)' : null}
                        </Text>
                        {habit.isArchived ? (
                          <HStack space={'xs'} alignItems="center">
                            <Button
                              w={38}
                              h={38}
                              borderRadius={'$full'}
                              bg={'#F4F7FF'}
                              justifyContent="center"
                              alignItems="center"
                              onPress={() =>
                                editConsistency({
                                  isArchived: false,
                                  id: habit?.id,
                                })
                              }>
                              <UnArchiveSVG />
                            </Button>
                            <Button
                              w={38}
                              h={38}
                              borderRadius={'$full'}
                              bg={'#F4F7FF'}
                              justifyContent="center"
                              alignItems="center"
                              onPress={() => {
                                setSelectedHabit(habit);
                                onDeleteOpen();
                              }}>
                              <TrashSVG />
                            </Button>
                          </HStack>
                        ) : (
                          <HStack space={'xs'} alignItems="center">
                            <Button
                              w={38}
                              h={38}
                              borderRadius={'$full'}
                              bg={'#F4F7FF'}
                              justifyContent="center"
                              alignItems="center"
                              onPress={() => {
                                setSelectedHabit(habit);
                                onSettingOpen();
                              }}>
                              <ActionsSVG
                                width={18}
                                height={18}
                                color={'#5C5E64'}
                              />
                            </Button>
                            <Button
                              w={38}
                              h={38}
                              borderRadius={'$full'}
                              bg={'#F4F7FF'}
                              justifyContent="center"
                              alignItems="center"
                              onPress={() => {
                                setName(habit.habitName);
                                setGoal(habit.habitGoalSet);
                                setSelectedHabit(habit);
                                onOpen();
                              }}>
                              <EditGraySVG />
                            </Button>
                            <Button
                              w={38}
                              h={38}
                              borderRadius={'$full'}
                              bg={'#F4F7FF'}
                              justifyContent="center"
                              alignItems="center"
                              onPress={() =>
                                editConsistency({
                                  isArchived: true,
                                  id: habit?.id,
                                })
                              }>
                              <ArchiveSVG />
                            </Button>
                            <Button
                              w={38}
                              h={38}
                              borderRadius={'$full'}
                              bg={'#F4F7FF'}
                              justifyContent="center"
                              alignItems="center"
                              onPress={() => {
                                setSelectedHabit(habit);
                                onDeleteOpen();
                              }}>
                              <TrashSVG />
                            </Button>
                          </HStack>
                        )}
                      </HStack>
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
          )}
        </Box>
        <Button
          mt={'$6'}
          variant="outline"
          borderRadius={'$full'}
          bg={'$white'}
          borderColor="#F35B2F"
          onPress={onOpen}>
          <ButtonIcon as={AddIcon} color="#F35B2F" />
          <ButtonText
            color="#F35B2F"
            fontFamily="Poppins-Light"
            fontWeight={'$normal'}>
            Add Consistency
          </ButtonText>
        </Button>
        <CustomModal isOpen={isOpen} onClose={onClose}>
          {modalBody()}
        </CustomModal>
        {selectedHabit ? (
          <CustomModal isOpen={isSettingOpen} onClose={onSettingClose}>
            {settingModalBody()}
          </CustomModal>
        ) : null}
        {selectedHabit ? (
          <CustomModal isOpen={isDeleteOpen} onClose={onDeleteClose}>
            {deleteModalBody()}
          </CustomModal>
        ) : null}
      </ScrollView>
    </Box>
  );
};
