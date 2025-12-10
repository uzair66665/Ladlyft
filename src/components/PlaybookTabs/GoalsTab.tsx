import {
  AddIcon,
  Box,
  Button,
  ButtonIcon,
  ButtonText,
  Divider,
  HStack,
  Spinner,
  Text,
  useToast,
  VStack,
} from '@gluestack-ui/themed';
import React, {useCallback, useEffect, useState} from 'react';
import {ScrollView} from 'react-native';

import {styles} from '../../styles/index.style';
import {Goal} from '../../assets/icons/Goal';
import {GoalCard} from './Partial/GoalCard';
import {
  useAddGoalMutation,
  useDeleteGoalMutation,
  useGetGoalsQuery,
  useUpdateGoalMutation,
} from '../../feature/playbookApi';
import {CustomModal} from '../CustomModal';
import {useDisclose} from '../../hooks';
import moment from 'moment';
import {GoalModal} from './Partial/GoalModal';
import {ToastMessage} from '../ToastMessage';
import { DeleteModalBody } from './Partial/DeleteModal';

export const GoalsTab= (): React.JSX.Element => {
  const {data: goals, isLoading} = useGetGoalsQuery<any>();
  const [updateGoal, {data: updateData, isSuccess, isLoading: isUpdating}] =
    useUpdateGoalMutation<any>();
    const [deleteGoal, {data:deleteData, isSuccess: isDeleted, isLoading: isDeleting}] =
    useDeleteGoalMutation<any>();
  const [addGoals, {data:addData, isSuccess: isAddSuccess, isLoading: isAdding}] = useAddGoalMutation<any>();

  const Toast = useToast();

  const {isOpen, onClose, onOpen} = useDisclose();
  const {isOpen: isOpenDelete, onClose: onCloseDelete, onOpen: onOpenDelete} = useDisclose();
  const {
    isOpen: isOpenModal,
    onClose: onCloseModal,
    onOpen: onOpenModal,
  } = useDisclose();

  const [selectedGoal, setSelectedGoal] = useState<any>(null);
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    goalDate: moment().toISOString(),
    goalDetails: '',
    habits: '',
    leadLyftCatId: 0,
    comments: '',
    supportSystem: '',
    directions:''
  });
  const [actionType, setActionType] = useState<string>('');

  const handleUpdateAction = useCallback(
    (goal: any) => {
      setFormData({
        id: goal.id,
        name: goal.name,
        goalDate: goal.goalDate,
        goalDetails: goal.goalDetails,
        habits: goal.habits,
        leadLyftCatId: goal.leadLyftCategory.id,
        comments: goal.comments,
        supportSystem: goal.supportSystem,
        directions: goal.direction
      });
      setSelectedGoal(goal);
      setActionType('update');
      onOpenModal();
    },
    [formData],
  );

  useEffect(() => {
    if (isSuccess && actionType ==='update') {
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage
            message="Goal updated succesfully!"
            status={'success'}
          />
        ),
      });
    } else if(isAddSuccess && actionType ==='add'){
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage
            message="Goal added succesfully!"
            status={'success'}
          />
        ),
      });
    } else if(isDeleted && actionType ==='delete'){
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage
            message="Goal deleted succesfully!"
            status={'success'}
          />
        ),
      });
    }
  }, [isSuccess, isAddSuccess, isDeleted]);

  const handleSubmit = async () => {
    try {
      if (actionType === 'update') {
        await updateGoal(formData).unwrap();
        onCloseModal();
      } else if(actionType ==='add'){
        await addGoals(formData).unwrap();
        onCloseModal();
      } else if(actionType ==='delete'){
        const payload = {
          id: selectedGoal.id
        }
        await deleteGoal(payload).unwrap();
        onCloseDelete();
      }
    } catch (error: any) {
      console.log('error', error);
      Toast.show({
        placement: 'top',
        render: () => <ToastMessage message={`${error.data.message}`} status={'error'} />,
      });
    }
  };

  const handleAddAction = () => {
    setFormData({
      id: '',
      name: '',
      goalDate: moment().toISOString(),
      goalDetails: '',
      habits: '',
      leadLyftCatId: 0,
      comments: '',
      supportSystem: '',
      directions:''
    });
    setActionType('add');
    onOpenModal();
  };

  const goalModal = () => {
    return (
      <Box flex={1}>
        <Text fontFamily="Poppins-Bold" fontWeight={'$bold'} color="#363636">
          Details
        </Text>
        <Text fontFamily="Poppins" fontSize={10}>
          Created on {moment(selectedGoal.createdAt).format('MMMM Do YYYY')}
        </Text>
        <Divider mt="$2" />
        <VStack mt="$2" space="sm">
          <Text fontFamily="Poppins" fontSize={14}>
            Goal Title
          </Text>
          <Box bg="#F8F9FF" p="$3" borderRadius={10}>
            <Text fontFamily="Poppins" fontSize={14} fontWeight={'$medium'}>
              {selectedGoal?.name}
            </Text>
          </Box>
          <Text fontFamily="Poppins" fontSize={14}>
            Category
          </Text>
          <Box bg="#F8F9FF" p="$3" borderRadius={10}>
            <Text fontFamily="Poppins" fontSize={14} fontWeight={'$medium'} textTransform='capitalize'>
              {selectedGoal.leadLyftCategory.leadLyftCatName}
            </Text>
          </Box>
          <Text
            fontFamily="Poppins"
            fontSize={14}
            fontWeight={'$medium'}
            color="#385FF9">
            Goal Details
          </Text>
          <Box bg="#F8F9FF" p="$3" borderRadius={10}>
            <Text fontFamily="Poppins" fontSize={14}>
              {selectedGoal.goalDetails}
            </Text>
          </Box>

          <Divider />
          <Text
            fontFamily="Poppins"
            fontSize={14}
            fontWeight={'$medium'}
            color="#385FF9">
            Additional Information
          </Text>
          <Text fontFamily="Poppins" fontSize={14}>
            Habbits
          </Text>
          <Box bg="#F8F9FF" p="$3" borderRadius={10}>
            <Text fontFamily="Poppins" fontSize={14} fontWeight={'$medium'}>
              {selectedGoal.habits}
            </Text>
          </Box>
          <Text fontFamily="Poppins" fontSize={14}>
            Support System
          </Text>
          <Box bg="#F8F9FF" p="$3" borderRadius={10}>
            <Text fontFamily="Poppins" fontSize={14} fontWeight={'$medium'}>
              {selectedGoal.supportSystem}
            </Text>
          </Box>
          <Text fontFamily="Poppins" fontSize={14}>
            Comments
          </Text>
          <Box bg="#F8F9FF" p="$3" borderRadius={10}>
            <Text fontFamily="Poppins" fontSize={14} fontWeight={'$medium'}>
              {selectedGoal.comments}
            </Text>
          </Box>
        </VStack>
        <Divider my="$2" />
        <Text alignSelf="flex-end" fontFamily="Poppins" fontSize={10}>
          Last updated: {moment(selectedGoal.updatedAt).format('MMMM Do YYYY')}
        </Text>
      </Box>
    );
  };

  return (
    <Box mt="$5" flex={1}>
      <Box flex={1} width={'$full'} borderRadius={15} bg={'$white'}>
        {isLoading ? (
          <Spinner color="#F35B2F" mt={10} />
        ) : (
          <ScrollView
            contentContainerStyle={styles.flexGrow}
            showsVerticalScrollIndicator={false}>
            <VStack p={'$3'} space="md">
              <HStack space="sm">
                <Goal />
                <Text
                  fontFamily="Poppins"
                  fontWeight={'$semibold'}
                  fontSize={20}
                  color="$black">
                  Goals
                </Text>
              </HStack>
              <Text fontFamily="Poppins" fontSize={14}>
                Set, Track, and Scheme your personal and professional
                objectives.
              </Text>
              {goals ? <VStack space="md">
                {goals?.map((goal: any, key: number) => {
                  const category = goal.leadLyftCategory.leadLyftCatName;
                  return (
                    <GoalCard
                      key={key}
                      title={goal.name}
                      category={category}
                      date={goal.goalDate}
                      handleViewGoal={() => {
                        setSelectedGoal(goal);
                        onOpen();
                      }}
                      handleGoal={() => handleUpdateAction(goal)}
                      handleDeleteGoal={()=>{
                        setActionType('delete');
                        setSelectedGoal(goal);
                        onOpenDelete();
                      }}
                    />
                  );
                })}
              </VStack> : <Text textAlign='center' italic fontFamily='Poppins-Light' fontSize={14}>Not found Goals</Text>}
              <Button
                onPress={handleAddAction}
                variant="outline"
                borderRadius={'$full'}
                bg={'$white'}
                borderColor="#F35B2F">
                <ButtonIcon as={AddIcon} color="#F35B2F" />
                <ButtonText
                  color="#F35B2F"
                  fontFamily="Poppins-Light"
                  fontWeight={'$normal'}>
                  Add Goal
                </ButtonText>
              </Button>
            </VStack>
          </ScrollView>
        )}
      </Box>
      <CustomModal isOpen={isOpenModal} onClose={onCloseModal}>
        <GoalModal
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          onCancel={onCloseModal}
          isLoading={actionType === 'update' ? isUpdating : isAdding}
          actionType ={actionType}
        />
      </CustomModal>
      <CustomModal isOpen={isOpen} onClose={onClose}>
        {selectedGoal && goalModal()}
      </CustomModal>
      <CustomModal isOpen={isOpenDelete} onClose={onCloseDelete}>
        <DeleteModalBody actionName='Goal' onPressDelete={handleSubmit} onCancel={onCloseDelete} isDeleting={isDeleting} />
      </CustomModal>
    </Box>
  );
};
