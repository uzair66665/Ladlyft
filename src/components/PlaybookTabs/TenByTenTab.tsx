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
import {Winner} from '../../assets/icons/Winner';
import {TenByTenCard} from './Partial/TenByTenCard';
import {
  useAddTenOutTenMutation,
  useDeleteTenOutTenMutation,
  useGetTenOutTenQuery,
  useUpdateTenOutTenMutation,
} from '../../feature/playbookApi';
import moment from 'moment';
import {useDisclose} from '../../hooks';
import {CustomModal} from '../CustomModal';
import {TenByTenModal} from './Partial/TenByTenModal';
import {ToastMessage} from '../ToastMessage';
import { DeleteModalBody } from './Partial/DeleteModal';

export const TenByTenTab: React.FC<{}> = () => {
  const {data, isLoading} = useGetTenOutTenQuery<any>();
  const [updateTenByTen, {data:updateData, isSuccess, isLoading: isUpdating}] =
    useUpdateTenOutTenMutation<any>();
  const [deleteTenOutTen, {data:deleteData, isSuccess: isDeleted, isLoading: isDeleting}] =
    useDeleteTenOutTenMutation<any>();
  const [addTenByTen, {data:addData, isSuccess: isAddSuccess, isLoading: isAdding}] =
    useAddTenOutTenMutation<any>();

  const Toast = useToast();

  const {isOpen, onClose, onOpen} = useDisclose();
  const {
    isOpen: isOpenModal,
    onClose: onCloseModal,
    onOpen: onOpenModal,
  } = useDisclose();
  const {
    isOpen: isOpenDelete,
    onClose: onCloseDelete,
    onOpen: onOpenDelete,
  } = useDisclose();

  const [selectedTenOutTen, setSelectedTenOutTen] = useState<any>(null);
  const [formData, setFormData] = useState({
    id: '',
    score10: '',
    score0: '',
    leadLyftCatId: 0,
  });
  const [actionType, setActionType] = useState<string>('');

  useEffect(() => {
    if (isSuccess && actionType ==='update') {
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage
            message="10/10 updated succesfully!"
            status={'success'}
          />
        ),
      });
    } else if (isAddSuccess && actionType ==='add') {
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage message="10/10 added succesfully!" status={'success'} />
        ),
      });
    } else if (isDeleted && actionType ==='delete') {
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage
            message="10/10 deleted succesfully!"
            status={'success'}
          />
        ),
      });
    }
  }, [isSuccess, isAddSuccess, isDeleted]);

  const handleUpdateAction = useCallback(
    (item: any) => {
      setFormData({
        id: item.id,
        score10: item.score10,
        score0: item.score0,
        leadLyftCatId: item.leadLyftCategory.id,
      });
      setActionType('update');
      onOpenModal();
    },
    [formData],
  );

  const handleAddAction = () => {
    setFormData({
      id: '',
      score10: '',
      score0: '',
      leadLyftCatId: 0,
    });
    setActionType('add');
    onOpenModal();
  };

  const handleSubmit = async () => {
    try {
      if (actionType === 'update') {
        const payload = {...formData};
        await updateTenByTen(payload).unwrap();
        onCloseModal();
      } else if (actionType === 'add') {
        const payload = {
          ...formData,
        };
        await addTenByTen(payload).unwrap();
        onCloseModal();
      } else if (actionType === 'delete') {
        const payload = {
          id: selectedTenOutTen.id,
        };
        await deleteTenOutTen(payload).unwrap();
        onCloseDelete();
      }
    } catch (error: any) {
      console.log('error', error);
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage message={`${error.data.message}`} status={'error'} />
        ),
      });
    }
  };

  const tenOutTenModal = () => {
    return (
      <Box flex={1}>
        <Text fontFamily="Poppins-Bold" fontWeight={'$bold'} color="#363636">
          Details
        </Text>
        <Text fontFamily="Poppins" fontSize={10}>
          Created on{' '}
          {moment(selectedTenOutTen.createdAt).format('MMMM Do YYYY')}
        </Text>
        <Divider mt="$2" />
        <VStack mt="$2" space="sm">
          <Text fontFamily="Poppins" fontSize={14}>
            Category
          </Text>
          <Box bg="#F8F9FF" p="$3" borderRadius={10}>
            <Text
              fontFamily="Poppins"
              fontSize={14}
              fontWeight={'$medium'}
              textTransform="capitalize">
              {selectedTenOutTen.leadLyftCategory.leadLyftCatName}
            </Text>
          </Box>
          <Text
            fontFamily="Poppins"
            fontSize={14}
            fontWeight={'$medium'}
            color="#385FF9">
            10/10 Details
          </Text>
          <Box bg="#F8F9FF" p="$3" borderRadius={10}>
            <Text fontFamily="Poppins" fontSize={14}>
              {selectedTenOutTen.score10}
            </Text>
          </Box>
          <Text
            fontFamily="Poppins"
            fontSize={14}
            fontWeight={'$medium'}
            color="#385FF9">
            0 Details
          </Text>
          <Box bg="#F8F9FF" p="$3" borderRadius={10}>
            <Text fontFamily="Poppins" fontSize={14}>
              {selectedTenOutTen.score0}
            </Text>
          </Box>
        </VStack>
        <Divider my="$2" />
        <Text alignSelf="flex-end" fontFamily="Poppins" fontSize={10}>
          Last updated:{' '}
          {moment(selectedTenOutTen.updatedAt).format('MMMM Do YYYY')}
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
                <Winner />
                <Text
                  fontFamily="Poppins"
                  fontWeight={'$semibold'}
                  fontSize={20}
                  color="$black">
                  10/10
                </Text>
              </HStack>
              <Text fontFamily="Poppins" fontSize={14}>
                Set, Track, and Scheme your personal and professional
                objectives.
              </Text>
              {data ? (
                <VStack space="md">
                  {data?.map((item: any, key: number) => {
                    const category = item.leadLyftCategory.leadLyftCatName;
                    return (
                      <TenByTenCard
                        key={key}
                        title={item.score10}
                        category={category}
                        handleView={() => {
                          setSelectedTenOutTen(item);
                          onOpen();
                        }}
                        handleEdit={() => handleUpdateAction(item)}
                        handleDelete={() => {
                            setActionType('delete');
                          setSelectedTenOutTen(item);
                          onOpenDelete();
                        }}
                      />
                    );
                  })}
                </VStack>
              ) : (
                <Text
                  textAlign="center"
                  italic
                  fontFamily="Poppins-Light"
                  fontSize={14}>
                  Not found 10/10
                </Text>
              )}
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
                  Add 10/10
                </ButtonText>
              </Button>
            </VStack>
          </ScrollView>
        )}
      </Box>
      <CustomModal isOpen={isOpen} onClose={onClose}>
        {selectedTenOutTen && tenOutTenModal()}
      </CustomModal>
      <CustomModal isOpen={isOpenModal} onClose={onCloseModal}>
        <TenByTenModal
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          onCancel={onCloseModal}
          isLoading={actionType === 'update' ? isUpdating : isAdding}
          actionType={actionType}
        />
      </CustomModal>
      <CustomModal isOpen={isOpenDelete} onClose={onCloseDelete}>
        <DeleteModalBody
          actionName="10/10"
          onPressDelete={handleSubmit}
          onCancel={onCloseDelete}
          isDeleting={isDeleting}
        />
      </CustomModal>
    </Box>
  );
};
