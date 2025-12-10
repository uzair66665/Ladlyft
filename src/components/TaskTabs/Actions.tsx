/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react';
import {
  Box,
  Text,
  useToast,
  HStack,
  Button,
  ScrollView,
  ButtonIcon,
  ButtonText,
  AddIcon,
  Divider,
  Input,
  InputField,
  RadioGroup,
  Radio,
  RadioIcon,
  RadioIndicator,
  RadioLabel,
  CircleIcon,
  Pressable,
  CalendarDaysIcon,
  Checkbox,
  CheckboxIndicator,
  CheckboxIcon,
  CheckIcon,
  CheckboxLabel,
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
} from '@gluestack-ui/themed';
import DateTimePicker from 'react-native-ui-datepicker';

import {ToastMessage} from '../ToastMessage';
import EditGraySVG from '../../assets/icons/EditGray';
import ArchiveSVG from '../../assets/icons/Archive';
import TrashSVG from '../../assets/icons/Trash';
import {styles} from '../../styles/index.style';
import {getButtonColor, getButtonTextColor, getColor} from '../../utils';
import moment from 'moment';
import CheckListSVG from '../../assets/icons/CheckList';
import {useDisclose} from '../../hooks';
import {CustomModal} from '../CustomModal';
import {CustomButton} from '../CustomButton';
import CustomSliderWithMarks from '../CustomSlider';
import {
  useAddActionMutation,
  useDeleteActionMutation,
  useUpdateActionMutation,
} from '../../feature/actionsApi';
import UnArchiveSVG from '../../assets/icons/UnArchive';
import UpdateSVG from '../../assets/icons/Update';
import {CustomAlert} from '../CustomAlert';

export const Actions = ({
  getActions,
  actions,
  isLoading,
  error,
  toggle,
}: any) => {
  const Toast = useToast();
  const {isOpen, onOpen, onClose} = useDisclose();
  const {isOpen: isDateOpen, onToggle} = useDisclose();
  const {
    isOpen: isAction,
    onOpen: onActionOpen,
    onClose: onActionClose,
  } = useDisclose();
  const {
    isOpen: isEdit,
    onOpen: onEditOpen,
    onClose: onEditClose,
  } = useDisclose();
  const {
    isOpen: isDelete,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclose();
  const {
    isOpen: isMulti,
    onOpen: onMultiOpen,
    onClose: onMultiClose,
  } = useDisclose();
  const [selectedAction, setSelectedAction] = useState<any>(null);
  const [sliderValue, setSliderValue] = useState<number>();
  const [actionType, setActionType] = useState('');
  const [reason, setReason] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [selectedActions, setSelectedActions] = useState<any>([]);
  const [multiActionData, setMultiActionData] = useState<any>([]); // Store data for each selected action
  const [formData, setFormData] = useState({
    actionName: '',
    dueDate: moment().toISOString(),
    actionCategoryId: '',
  });

  const [updateAction, {data, isLoading: isActionLoading, error: actionError}] =
    useUpdateActionMutation<any>();
  const [
    addAction,
    {data: actionData, isLoading: isAddActionLoading, error: addActionError},
  ] = useAddActionMutation<any>();
  const [
    deleteAction,
    {data: deleteData, isLoading: isDeleteLoading, error: deleteError},
  ] = useDeleteActionMutation<any>();

  const showToast = (title: string, status: string) => {
    Toast.show({
      placement: 'top',
      render: () => <ToastMessage message={title} status={status} />,
    });
  };

  useEffect(() => {
    if (error?.data?.message) {
      showToast(error?.data?.message, 'error');
    } else if (actionError?.data?.message) {
      showToast(actionError?.data?.message, 'error');
    } else if (addActionError?.data?.message) {
      showToast(addActionError?.data?.message, 'error');
    } else if (deleteError?.data?.message) {
      showToast(deleteError?.data?.message, 'error');
    }
  }, [error, actionError, addActionError, deleteError]);

  useEffect(() => {
    if (data) {
      showToast('Action Updated Successfully', 'success');
      onClose();
      onEditClose();
    } else if (actionData) {
      showToast('Action added successfully', 'success');
      onActionClose();
    } else if (deleteData) {
      showToast('Action deleted successfully', 'success');
    }
    if (data || actionData || deleteData) {
      getActions({isArchived: toggle});
      setSelectedAction(null);
      setSelectedActions([]);
    }
  }, [data, actionData, deleteData]);

  useEffect(() => {
    if (selectedAction) {
      setSliderValue(selectedAction.currentScore);
      setActionType(selectedAction.actionStatus);
    }
  }, [selectedAction]);

  const handleMultiActionChange = (
    index: number,
    field: string,
    value: any,
  ) => {
    const updatedData = [...multiActionData];
    updatedData[index] = {
      ...updatedData[index],
      [field]: value,
    };
    setMultiActionData(updatedData);
  };

  const handleSubmitMultiActions = () => {
    const allFilled = multiActionData.every(
      (action: any) => action.reason && action.score !== undefined,
    );

    if (!allFilled) {
      showToast('Please provide reason and score for all actions', 'error');
      return;
    }

    const actionsToUpdate = selectedActions.map(
      (action: any, index: number) => ({
        actionId: action.id,
        actionCategoryId: action.actionCategoryId,
        actionStatus: multiActionData[index]?.actionType || actionType,
        completionDate: moment(new Date()).toISOString(),
        reason: multiActionData[index]?.reason || reason,
        score: multiActionData[index]?.score || sliderValue,
      }),
    );
    updateAction(actionsToUpdate);
  };

  const modalBody = () => {
    return (
      <Box>
        <Text
          fontSize={'$lg'}
          fontWeight={'$bold'}
          fontFamily="Poppins-Bold"
          color={'$black'}>
          Update Action Status
        </Text>
        <HStack alignItems="center" space={'xs'} flexWrap="wrap" mt={'$4'}>
          <Text fontSize={'$sm'} fontFamily="Poppins">
            Please Select Score
          </Text>
          <Text fontSize={'$sm'} fontFamily="Poppins-Bold" fontWeight={'$bold'}>
            ({selectedAction.currentScore} is your previous score)
          </Text>
        </HStack>
        <CustomSliderWithMarks
          score={selectedAction.currentScore}
          sliderValue={sliderValue}
          setSliderValue={setSliderValue}
        />
        <Text fontSize={'$sm'} fontFamily="Poppins" mt={'$4'}>
          If updated score, please clarify the reason*
        </Text>
        <Input borderColor="#e3e9ff" borderRadius={10} mt={'$2'}>
          <InputField value={reason} onChangeText={setReason} />
        </Input>
        <Text fontSize={'$sm'} fontFamily="Poppins" mt={'$2'}>
          Please select status
        </Text>
        <RadioGroup mt={'$2'} value={actionType} onChange={setActionType}>
          <Radio value="COMPLETED" size="md">
            <RadioIndicator mr="$2" borderColor="#385ff9">
              <CircleIcon color={'#385ff9'} />
            </RadioIndicator>
            <RadioLabel $active-color="#385ff9">Completed</RadioLabel>
          </Radio>
          <Radio value="DIDNOT" size="md" mt={'$2'}>
            <RadioIndicator mr="$2" borderColor="#f69709">
              <CircleIcon color={'#f69709'} />
            </RadioIndicator>
            <RadioLabel $active-color="#f69709">I didn't do it</RadioLabel>
          </Radio>
        </RadioGroup>
        <Text fontSize={'$sm'} fontFamily="Poppins" mt={'$2'}>
          Private note to coach
        </Text>
        <Input borderColor="#e3e9ff" borderRadius={10} mt={'$2'}>
          <InputField value={note} onChangeText={setNote} />
        </Input>
        <Text fontSize={'$sm'} fontFamily="Poppins" mt={'$2'}>
          Completed
        </Text>
        <Pressable
          mt={'$2'}
          borderWidth={1}
          borderRadius={10}
          borderColor={'#e3e9ff'}
          p={'$3'}
          disabled>
          <HStack justifyContent="space-between" alignItems="center">
            <Text>{moment(selectedAction.dueDate).format('MM/DD/YYYY')}</Text>
            <CalendarDaysIcon />
          </HStack>
        </Pressable>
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
              if (!reason) {
                showToast('Please provide reason', 'error');
              } else {
                updateAction([
                  {
                    actionId: selectedAction.id,
                    actionCategoryId: selectedAction.actionCategoryId,
                    actionStatus: actionType,
                    completionDate: moment(new Date()).toISOString(),
                    reason: reason,
                    score: sliderValue,
                  },
                ]);
              }
            }}
            isLoading={isActionLoading}
            title={'Update'}
          />
        </HStack>
      </Box>
    );
  };

  const modalMultiBody = () => {
    return (
      <Box>
        <Text
          fontSize={'$lg'}
          fontWeight={'$bold'}
          fontFamily="Poppins-Bold"
          color={'$black'}>
          Update Action Status
        </Text>
        {selectedActions.map((action: any, index: number) => (
          <Box key={index} mt={'$2'}>
            {index !== 0 && <Divider my={'$2'} />}
            <Text
              fontSize={'$xl'}
              fontFamily="Poppins-Bold"
              fontWeight={'$bold'}
              color={'$black'}>
              {index + 1}: {action.actionName}
            </Text>
            <HStack alignItems="center" space={'xs'} flexWrap="wrap" mt={'$4'}>
              <Text fontSize={'$sm'} fontFamily="Poppins">
                Please Select Score
              </Text>
              <Text
                fontSize={'$sm'}
                fontFamily="Poppins-Bold"
                fontWeight={'$bold'}>
                ({action.currentScore} is your previous score)
              </Text>
            </HStack>
            <CustomSliderWithMarks
              score={action.currentScore}
              sliderValue={multiActionData[index]?.score || action.currentScore}
              setSliderValue={(value: any) =>
                handleMultiActionChange(index, 'score', value)
              }
            />
            <Text fontSize={'$sm'} fontFamily="Poppins" mt={'$4'}>
              If updated score, please clarify the reason*
            </Text>
            <Input borderColor="#e3e9ff" borderRadius={10} mt={'$2'}>
              <InputField
                value={multiActionData[index]?.reason || ''}
                onChangeText={value =>
                  handleMultiActionChange(index, 'reason', value)
                }
              />
            </Input>
            <Text fontSize={'$sm'} fontFamily="Poppins" mt={'$2'}>
              Please select status
            </Text>
            <RadioGroup
              mt={'$2'}
              value={multiActionData[index]?.actionType}
              onChange={value =>
                handleMultiActionChange(index, 'actionType', value)
              }>
              <Radio value="COMPLETED" size="md">
                <RadioIndicator mr="$2" borderColor="#385ff9">
                  <RadioIcon as={CircleIcon} color={'#385ff9'} />
                </RadioIndicator>
                <RadioLabel $active-color="#385ff9">Completed</RadioLabel>
              </Radio>
              <Radio value="DIDNOT" size="md" mt={'$2'}>
                <RadioIndicator mr="$2" borderColor="#f69709">
                  <RadioIcon as={CircleIcon} color={'#f69709'} />
                </RadioIndicator>
                <RadioLabel $active-color="#f69709">I didn't do it</RadioLabel>
              </Radio>
            </RadioGroup>
            <Text fontSize={'$sm'} fontFamily="Poppins" mt={'$2'}>
              Private note to coach
            </Text>
            <Input borderColor="#e3e9ff" borderRadius={10} mt={'$2'}>
              <InputField value={note} onChangeText={setNote} />
            </Input>
            <Text fontSize={'$sm'} fontFamily="Poppins" mt={'$2'}>
              Completed
            </Text>
            <Pressable
              mt={'$2'}
              borderWidth={1}
              borderRadius={10}
              borderColor={'#e3e9ff'}
              p={'$3'}
              disabled>
              <HStack justifyContent="space-between" alignItems="center">
                <Text>{moment(action.dueDate).format('MM/DD/YYYY')}</Text>
                <CalendarDaysIcon />
              </HStack>
            </Pressable>
          </Box>
        ))}
        <HStack justifyContent="space-between" alignItems="center" mt={'$4'}>
          <Button
            variant="outline"
            borderColor="#F35B2F"
            borderRadius={'$full'}
            onPress={onMultiClose}>
            <ButtonText
              color="#F35B2F"
              fontFamily="Poppins-Light"
              fontWeight={400}>
              Cancel
            </ButtonText>
          </Button>
          <CustomButton
            handleSubmit={handleSubmitMultiActions}
            isLoading={isActionLoading}
            title={'Update'}
          />
        </HStack>
      </Box>
    );
  };

  const modalAddAction = () => {
    return (
      <Box>
        <Text fontSize={'$lg'} fontFamily="Poppins-Bold" fontWeight={'$bold'}>
          {selectedAction ? 'Update Action' : 'Add New Action'}
        </Text>
        <Text fontSize={'$sm'} fontFamily="Poppins" mt={'$3'}>
          Select Category
        </Text>
        <Select
          w={'100%'}
          mt={'$2'}
          selectedValue={`${formData.actionCategoryId}`}
          onValueChange={value =>
            setFormData((prev: any) => ({...prev, actionCategoryId: value}))
          }>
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
              <SelectItem label="Overall" value={'4'} />
              <SelectItem label="Personal" value={'1'} />
              <SelectItem label="Relationship" value={'2'} />
              <SelectItem label="Work" value={'3'} />
            </SelectContent>
          </SelectPortal>
        </Select>
        <Text fontSize={'$sm'} fontFamily="Poppins" mt={'$3'}>
          Action Title *
        </Text>
        <Input borderColor="#e3e9ff" borderRadius={10} mt={'$2'}>
          <InputField
            value={formData.actionName}
            onChangeText={value =>
              setFormData((prev: any) => ({...prev, actionName: value}))
            }
          />
        </Input>
        <Text fontSize={'$sm'} fontFamily="Poppins" mt={'$3'}>
          On which day would you like to complete this action? *
        </Text>
        <Pressable
          borderWidth={1}
          borderRadius={10}
          borderColor={'#e3e9ff'}
          p={'$3'}
          onPress={onToggle}>
          <HStack justifyContent="space-between" alignItems="center">
            <Text>{moment(formData.dueDate).format('MM/DD/YYYY')}</Text>
            <CalendarDaysIcon />
          </HStack>
        </Pressable>
        {isDateOpen ? (
          <Box bg={'$white'} w={'100%'} p={'$3'} borderRadius={20}>
            <DateTimePicker
              mode="single"
              date={new Date(formData.dueDate)}
              onChange={(params: any) => {
                setFormData((prev: any) => ({
                  ...prev,
                  dueDate: moment(`${params?.date}`).toISOString(),
                }));
              }}
              selectedItemColor={'#F35B2F'}
            />
          </Box>
        ) : null}
        <HStack justifyContent="space-between" alignItems="center" mt={'$4'}>
          <Button
            variant="outline"
            borderColor="#F35B2F"
            borderRadius={'$full'}
            onPress={onActionClose}>
            <ButtonText
              color="#F35B2F"
              fontFamily="Poppins-Light"
              fontWeight={400}>
              Cancel
            </ButtonText>
          </Button>
          <CustomButton
            handleSubmit={() => {
              if (selectedAction) {
                updateAction([{...formData, actionId: selectedAction?.id}]);
              } else {
                addAction(formData);
              }
            }}
            isLoading={isAddActionLoading || isActionLoading}
            title={selectedAction ? 'Update' : 'Add'}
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
          Do you really want to delete {selectedAction?.actionName} action?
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
              deleteAction({
                actionIds:
                  selectedActions.length > 0
                    ? selectedActions.map((action: any) => action?.id)
                    : [selectedAction.id],
              });
            }}
            isLoading={isDeleteLoading}
            title={'Confirm'}
          />
        </HStack>
      </Box>
    );
  };

  return (
    <Box flex={1} mt={'$4'}>
      {actions &&
      actions.filter((action: any) => action.actionStatus === 'INPROGRESS')
        .length > 0 ? (
        <CustomAlert
          title={`You have ${
            actions.filter(
              (action: any) => action.actionStatus === 'INPROGRESS',
            ).length
          } pending actions. Please complete them before adding new ones. Please update the status of any incomplete or in-progress actions before adding more.`}
        />
      ) : null}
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
            <Box>
              {actions && !actions.length ? (
                <Text
                  textAlign="center"
                  fontFamily="Poppins-Light"
                  fontWeight={'$normal'}
                  color="#363636">
                  Actions are not available...
                </Text>
              ) : (
                <Box>
                  {selectedActions.length > 0 ? (
                    <HStack
                      justifyContent="space-between"
                      alignItems="center"
                      mb={'$2'}>
                      <Text
                        color="#f25b2e"
                        fontWeight={'$bold'}
                        fontFamily="Poppins-Bold">
                        {selectedActions.length} action(s) selected
                      </Text>
                      <HStack>
                        <Button
                          w={38}
                          h={38}
                          borderRadius={'$full'}
                          bg={'transparent'}
                          justifyContent="center"
                          alignItems="center"
                          onPress={onMultiOpen}>
                          <UpdateSVG />
                        </Button>
                        <Button
                          w={38}
                          h={38}
                          borderRadius={'$full'}
                          bg={'transparent'}
                          justifyContent="center"
                          alignItems="center"
                          onPress={onDeleteOpen}>
                          <TrashSVG />
                        </Button>
                      </HStack>
                    </HStack>
                  ) : null}
                  {[...actions]
                    ?.sort(
                      (a: any, b: any) =>
                        new Date(a.createdAt).getTime() -
                        new Date(b.createdAt).getTime(),
                    )
                    ?.map((action: any, index: number) => (
                      <Box
                        key={index}
                        borderWidth={1}
                        borderColor="#eff2f8"
                        borderRadius={20}
                        p={'$4'}
                        mb={'$3'}>
                        <Checkbox
                          size="md"
                          value={''}
                          onChange={value => {
                            if (value) {
                              setSelectedActions((prev: any) => [
                                ...prev,
                                action,
                              ]);
                            } else {
                              setSelectedActions(
                                selectedActions.filter(
                                  (value1: any) => value1.id !== action.id,
                                ),
                              );
                            }
                          }}>
                          <CheckboxIndicator mr="$2" borderRadius={'$full'}>
                            <CheckboxIcon as={CheckIcon} color={'$white'} />
                          </CheckboxIndicator>
                          <CheckboxLabel
                            fontFamily="Poppins"
                            fontWeight={'$normal'}
                            color="#363636">
                            {action.actionName}{' '}
                            {action.isArchived ? '(Archived)' : null}
                          </CheckboxLabel>
                        </Checkbox>
                        {action.isArchived ? (
                          <HStack
                            mt={'$3'}
                            space={'xs'}
                            alignItems="center"
                            justifyContent="flex-end">
                            <Button
                              w={38}
                              h={38}
                              borderRadius={'$full'}
                              bg={'#F4F7FF'}
                              justifyContent="center"
                              alignItems="center"
                              onPress={() =>
                                updateAction([
                                  {actionId: action.id, isArchived: false},
                                ])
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
                                setSelectedAction(action);
                                onDeleteOpen();
                              }}>
                              <TrashSVG />
                            </Button>
                          </HStack>
                        ) : (
                          <HStack
                            mt={'$3'}
                            space={'xs'}
                            alignItems="center"
                            justifyContent="flex-end">
                            <Button
                              w={38}
                              h={38}
                              borderRadius={'$full'}
                              bg={'#F4F7FF'}
                              justifyContent="center"
                              alignItems="center"
                              onPress={() => {
                                onOpen();
                                setSelectedAction(action);
                              }}>
                              <CheckListSVG />
                            </Button>
                            <Button
                              w={38}
                              h={38}
                              borderRadius={'$full'}
                              bg={'#F4F7FF'}
                              justifyContent="center"
                              alignItems="center"
                              onPress={() => {
                                setSelectedAction(action);
                                setFormData({
                                  actionName: action.actionName,
                                  actionCategoryId: action.actionCategoryId,
                                  dueDate: action.dueDate,
                                });
                                onEditOpen();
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
                                updateAction([
                                  {actionId: action.id, isArchived: true},
                                ])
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
                                setSelectedAction(action);
                                onDeleteOpen();
                              }}>
                              <TrashSVG />
                            </Button>
                          </HStack>
                        )}
                        <Divider my={'$4'} bg={'#eff2f8'} />
                        <HStack
                          justifyContent="space-between"
                          alignItems="center">
                          <Text
                            fontFamily="Poppins-Bold"
                            fontWeight={'$bold'}
                            color={'#363636'}>
                            Status:
                          </Text>
                          <Button
                            size={'sm'}
                            variant="outline"
                            {...getButtonColor(action.actionStatus)}
                            borderRadius={10}
                            onPress={() => {
                              onOpen();
                              setSelectedAction(action);
                            }}>
                            <ButtonText
                              {...getButtonTextColor(action.actionStatus)}>
                              {action.actionStatus === 'DIDNOT'
                                ? "I didn't do it"
                                : action.actionStatus}
                            </ButtonText>
                          </Button>
                        </HStack>
                        <HStack
                          mt={'$3'}
                          justifyContent="space-between"
                          alignItems="center">
                          <Text
                            fontFamily="Poppins-Bold"
                            fontWeight={'$bold'}
                            color={'#363636'}>
                            Due Date:
                          </Text>
                          <Box borderRadius={10} bg={'#f4f7ff'} p={'$3'}>
                            <Text
                              fontFamily="Poppins"
                              fontWeight={'$normal'}
                              color="#363636"
                              fontSize={'$sm'}>
                              {moment(action.dueDate).format('YYYY-MM-DD')}
                            </Text>
                          </Box>
                        </HStack>
                        <HStack
                          mt={'$3'}
                          justifyContent="space-between"
                          alignItems="center">
                          <Text
                            fontFamily="Poppins-Bold"
                            fontWeight={'$bold'}
                            color={'#363636'}>
                            Category:
                          </Text>
                          <Box borderRadius={10} bg={'#f4f7ff'} p={'$3'}>
                            <Text
                              fontFamily="Poppins"
                              fontWeight={'$500'}
                              fontSize={'$sm'}
                              textTransform="capitalize"
                              color={getColor(
                                action.actionCategory.leadLyftCatName,
                              )}>
                              {action.actionCategory.leadLyftCatName}
                            </Text>
                          </Box>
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
          onPress={onActionOpen}
          disabled={
            actions?.filter(
              (action: any) => action.actionStatus === 'INPROGRESS',
            ).length > 0
          }>
          <ButtonIcon as={AddIcon} color="#F35B2F" />
          <ButtonText
            color="#F35B2F"
            fontFamily="Poppins-Light"
            fontWeight={'$normal'}>
            Add Action
          </ButtonText>
        </Button>
      </ScrollView>
      <CustomModal isOpen={isAction} onClose={onActionClose}>
        {modalAddAction()}
      </CustomModal>
      {selectedAction ? (
        <CustomModal isOpen={isEdit} onClose={onEditClose}>
          {modalAddAction()}
        </CustomModal>
      ) : null}
      {selectedAction ? (
        <CustomModal isOpen={isOpen} onClose={onClose}>
          {modalBody()}
        </CustomModal>
      ) : null}
      {selectedActions.length > 0 ? (
        <CustomModal isOpen={isMulti} onClose={onMultiClose}>
          {modalMultiBody()}
        </CustomModal>
      ) : null}
      {selectedAction || selectedActions.length > 0 ? (
        <CustomModal isOpen={isDelete} onClose={onDeleteClose}>
          {deleteModalBody()}
        </CustomModal>
      ) : null}
    </Box>
  );
};
