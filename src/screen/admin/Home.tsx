/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react';
import {
  AddIcon,
  Box,
  Button,
  ButtonIcon,
  ButtonText,
  HStack,
  Input,
  InputField,
  InputSlot,
  SearchIcon,
  Text,
  useToast,
  ScrollView,
  Divider,
  FormControl,
  FormControlLabelText,
  FormControlLabel,
  Select,
  SelectTrigger,
  SelectInput,
  Icon,
  ChevronDownIcon,
  SelectPortal,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicatorWrapper,
  SelectDragIndicator,
  SelectItem,
  SelectScrollView,
} from '@gluestack-ui/themed';
import {SafeAreaView} from 'react-native';
import ColorPicker, {Panel1, Preview, HueSlider} from 'reanimated-color-picker';

import {
  useAddLeadLyftCategoryMutation,
  useDeleteLeadLyftCategoryMutation,
  useLazyGetLeadLyftCategoriesQuery,
  useUpdateLeadLyftCategoryMutation,
} from '../../feature/leadLyftApi';
import {useGetUserQuery} from '../../feature/authApi';
import {ToastMessage} from '../../components/ToastMessage';
import {styles} from '../../styles/index.style';
import {useDisclose} from '../../hooks';
import {CustomModal} from '../../components';
import {UserAvatar} from '../../components/UserAvatar';
import {useGetUsersQuery} from '../../feature/usersApi';
import {CustomButton} from '../../components/CustomButton';
import ActionsSVG from '../../assets/icons/Actions';
import TrashSVG from '../../assets/icons/Trash';
import {omit} from 'lodash';

export const AdminHome = () => {
  const Toast = useToast();
  const {isOpen, onOpen, onClose} = useDisclose();
  const {
    isOpen: isEditOpen,
    onOpen: onEditOpen,
    onClose: onEditClose,
  } = useDisclose();
  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclose();
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState<any>({
    userId: 0,
    leadLyftCatName: '',
    leadLyftCatMinScore: '0',
    leadLyftCatMaxScore: '0',
    color: '#ff0000',
    id: null,
  });
  const [userSearchTerm, setUserSearchTerm] = useState(''); // For user search
  const {data, error} = useGetUserQuery<any>();
  const {data: users, error: usersError} = useGetUsersQuery<any>();
  const [getCategories, {data: categories, error: categoryError}] =
    useLazyGetLeadLyftCategoriesQuery<any>();
  const [addCategory, {data: cat, error: catError, isLoading}] =
    useAddLeadLyftCategoryMutation<any>();
  const [
    updateCategory,
    {data: updateCat, error: updateCatError, isLoading: isUpdating},
  ] = useUpdateLeadLyftCategoryMutation<any>();
  const [
    deleteCategory,
    {data: deleteCat, error: deleteCatError, isLoading: isDeleting},
  ] = useDeleteLeadLyftCategoryMutation<any>();

  const showToast = (title: string, status: string) => {
    Toast.show({
      placement: 'top',
      render: () => <ToastMessage message={title} status={status} />,
    });
  };

  useEffect(() => {
    if (error?.data?.message) {
      showToast(error?.data?.message, 'error');
    } else if (categoryError?.data?.message) {
      showToast(categoryError?.data?.message, 'error');
    } else if (usersError?.data?.message) {
      showToast(usersError?.data?.message, 'error');
    } else if (catError?.data?.message) {
      showToast(catError?.data?.message, 'error');
    } else if (updateCatError?.data?.message) {
      showToast(updateCatError?.data?.message, 'error');
    } else if (deleteCatError?.data?.message) {
      showToast(deleteCatError?.data?.message, 'error');
    }
  }, [
    error,
    categoryError,
    usersError,
    catError,
    updateCatError,
    deleteCatError,
  ]);

  useEffect(() => {
    if (cat?.message) {
      showToast(cat?.message, 'success');
      onClose();
    } else if (updateCat?.message) {
      showToast(updateCat?.message, 'success');
      onEditClose();
    } else if (deleteCat) {
      showToast('Category Deleted Successfuly', 'success');
      onDeleteClose();
    }
    if (data?.user?.id) {
      getCategories({id: data?.user?.id});
    }
  }, [data?.user?.id, cat, updateCat, deleteCat]);

  const filteredCategories = categories?.filter((category: any) =>
    category.leadLyftCatName.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Filter users based on userSearchTerm
  const filteredUsers = users?.filter((user: any) =>
    `${user.firstName} ${user.email}`
      .toLowerCase()
      .includes(userSearchTerm.toLowerCase()),
  );

  const handleInputChange = (key: string, value: any) => {
    setFormData((prevState: any) => ({
      ...prevState,
      [key]: value,
    }));
  };

  const modalBody = () => {
    return (
      <Box>
        <Text
          fontFamily="Poppins-Bold"
          fontWeight={'$bold'}
          color={'$black'}
          fontSize={'$lg'}>
          {isEditOpen ? 'Update Category' : 'Add New Category'}
        </Text>
        <FormControl isRequired mt={'$3'}>
          <FormControlLabel>
            <FormControlLabelText
              fontSize={'$sm'}
              fontFamily="Poppins"
              fontWeight={'$normal'}
              color={'#959595'}>
              Select client to assign this category
            </FormControlLabelText>
          </FormControlLabel>
          <Select
            isDisabled={isEditOpen}
            selectedValue={`${formData.userId}`}
            onValueChange={value => handleInputChange('userId', value)}>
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
                <SelectScrollView>
                  <Input borderColor="#e3e9ff" borderRadius={10} mt={'$2'}>
                    <InputField
                      placeholder="Search user"
                      value={userSearchTerm}
                      onChangeText={setUserSearchTerm}
                    />
                  </Input>
                  {filteredUsers &&
                    filteredUsers.map((user: any, index: number) => (
                      <SelectItem
                        key={index}
                        value={user.id}
                        label={`${user.firstName} \n email: ${user.email}`}
                      />
                    ))}
                </SelectScrollView>
              </SelectContent>
            </SelectPortal>
          </Select>
        </FormControl>
        <FormControl mt={'$3'} isRequired>
          <FormControlLabel>
            <FormControlLabelText
              fontSize={'$sm'}
              fontFamily="Poppins"
              fontWeight={'$normal'}
              color={'#959595'}>
              Category Name
            </FormControlLabelText>
          </FormControlLabel>
          <Input borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              value={formData.leadLyftCatName}
              onChangeText={value =>
                handleInputChange('leadLyftCatName', value)
              }
            />
          </Input>
        </FormControl>
        <FormControl mt={'$3'} isRequired>
          <FormControlLabel>
            <FormControlLabelText
              fontSize={'$sm'}
              fontFamily="Poppins"
              fontWeight={'$normal'}
              color={'#959595'}>
              Set Minimum Score
            </FormControlLabelText>
          </FormControlLabel>
          <Input borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              keyboardType={'number-pad'}
              value={`${formData.leadLyftCatMinScore}`}
              onChangeText={(value: any) =>
                handleInputChange('leadLyftCatMinScore', `${value}`)
              }
            />
          </Input>
        </FormControl>
        <FormControl mt={'$3'} isRequired>
          <FormControlLabel>
            <FormControlLabelText
              fontSize={'$sm'}
              fontFamily="Poppins"
              fontWeight={'$normal'}
              color={'#959595'}>
              Set Maximum Score
            </FormControlLabelText>
          </FormControlLabel>
          <Input borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              keyboardType={'number-pad'}
              value={`${formData.leadLyftCatMaxScore}`}
              onChangeText={(value: any) =>
                handleInputChange('leadLyftCatMaxScore', `${value}`)
              }
            />
          </Input>
        </FormControl>
        <FormControl mt={'$3'} isRequired>
          <FormControlLabel>
            <FormControlLabelText
              fontSize={'$sm'}
              fontFamily="Poppins"
              fontWeight={'$normal'}
              color={'#959595'}>
              Choose a color
            </FormControlLabelText>
          </FormControlLabel>
          <ColorPicker
            value={formData?.color}
            onComplete={color => handleInputChange('color', color.hex)}>
            <Preview />
            <Panel1 />
            <HueSlider />
          </ColorPicker>
        </FormControl>
        <HStack justifyContent="space-between" alignItems="center" mt={'$4'}>
          <Button
            variant="outline"
            borderColor="#F35B2F"
            borderRadius={'$full'}
            onPress={() => {
              if (isEditOpen) {
                onEditClose();
              } else {
                onClose();
              }
            }}>
            <ButtonText
              color="#F35B2F"
              fontFamily="Poppins-Light"
              fontWeight={400}>
              Cancel
            </ButtonText>
          </Button>
          <CustomButton
            handleSubmit={() => {
              if (isEditOpen) {
                updateCategory({...omit(formData, ['userId'])});
              } else {
                addCategory({...omit(formData, ['id'])});
              }
            }}
            isLoading={isLoading || isUpdating}
            title={isEditOpen ? 'Update' : 'Add'}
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
          Do you really want to delete {formData?.leadLyftCatName} action?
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
              deleteCategory({
                id: formData?.id,
              });
            }}
            isLoading={isDeleting}
            title={'Confirm'}
          />
        </HStack>
      </Box>
    );
  };

  return (
    <Box flex={1} bg={'#f8f9ff'}>
      <SafeAreaView style={styles.flex}>
        <ScrollView
          contentContainerStyle={styles.flexGrow}
          showsVerticalScrollIndicator={false}>
          <Box flex={1} py={'$6'} px={'$4'}>
            <HStack justifyContent="flex-end">
              <UserAvatar data={data} />
            </HStack>
            <HStack justifyContent="space-between" alignItems="center">
              <Text
                fontFamily="Poppins-Bold"
                fontWeight={'$bold'}
                fontSize={'$lg'}
                color={'$black'}>
                Leadlyft Categories
              </Text>
              <Button bg={'transparent'} onPress={onOpen}>
                <ButtonIcon as={AddIcon} color={'#f25b2e'} />
                <ButtonText color={'#f25b2e'}>Add Category</ButtonText>
              </Button>
            </HStack>
            <Box
              bg={'$white'}
              borderRadius={20}
              p={'$4'}
              mt={'$3'}
              softShadow="1">
              <Input borderColor="#e3e9ff" borderRadius={10} mt={'$2'}>
                <InputField
                  placeholder="Search by leadlyft"
                  value={searchTerm}
                  onChangeText={setSearchTerm}
                />
                <InputSlot>
                  <SearchIcon mr={'$3'} />
                </InputSlot>
              </Input>
              {filteredCategories &&
                filteredCategories.map((category: any, index: any) => (
                  <Box
                    key={index}
                    borderWidth={1}
                    borderColor="#eff2f8"
                    borderRadius={16}
                    mt={'$3'}
                    p={'$4'}>
                    <HStack justifyContent="space-between" alignItems="center">
                      <Text
                        fontFamily="Poppins-Bold"
                        fontWeight={'$bold'}
                        fontSize={'$md'}
                        color={'$black'}
                        textTransform="capitalize">
                        {category.leadLyftCatName}
                      </Text>
                      {!category.isDefault ? (
                        <HStack alignItems="center" space={'sm'}>
                          <Button
                            w={38}
                            h={38}
                            borderRadius={'$full'}
                            bg={'#F4F7FF'}
                            onPress={() => {
                              onEditOpen();
                              setFormData({
                                userId: category.userId,
                                leadLyftCatName: category.leadLyftCatName,
                                leadLyftCatMinScore:
                                  category.leadLyftCatMinScore,
                                leadLyftCatMaxScore:
                                  category.leadLyftCatMaxScore,
                                color: category.color,
                                id: category.id,
                              });
                            }}>
                            <ActionsSVG
                              width={20}
                              height={20}
                              color={'#5b5e63'}
                            />
                          </Button>
                          <Button
                            w={38}
                            h={38}
                            borderRadius={'$full'}
                            bg={'#F4F7FF'}
                            onPress={() => {
                              onDeleteOpen();
                              setFormData({
                                leadLyftCatName: category.leadLyftCatName,
                                id: category.id,
                              });
                            }}>
                            <TrashSVG />
                          </Button>
                        </HStack>
                      ) : null}
                    </HStack>
                    <Divider bg={'#eff2f8'} my={'$3'} />
                    <HStack
                      alignItems="center"
                      bg={'#f4f7ff'}
                      borderRadius={12}
                      p={'$2'}>
                      <Text
                        fontFamily="Poppins"
                        fontWeight={'$semibold'}
                        color={'#ff6247'}>
                        Minimum Score
                      </Text>
                      <Text
                        fontFamily="Poppins"
                        fontWeight={'$semibold'}
                        color={'$black'}>
                        : {category.leadLyftCatMinScore}
                      </Text>
                    </HStack>
                    <HStack
                      alignItems="center"
                      bg={'#f4f7ff'}
                      borderRadius={12}
                      p={'$2'}
                      mt={'$3'}>
                      <Text
                        fontFamily="Poppins"
                        fontWeight={'$semibold'}
                        color={'#4682b4'}>
                        Maximum Score
                      </Text>
                      <Text
                        fontFamily="Poppins"
                        fontWeight={'$semibold'}
                        color={'$black'}>
                        : {category.leadLyftCatMaxScore}
                      </Text>
                    </HStack>
                  </Box>
                ))}
            </Box>
          </Box>
        </ScrollView>
        <CustomModal isOpen={isOpen} onClose={onClose}>
          {modalBody()}
        </CustomModal>
        <CustomModal isOpen={isEditOpen} onClose={onEditClose}>
          {modalBody()}
        </CustomModal>
        <CustomModal isOpen={isDeleteOpen} onClose={onDeleteClose}>
          {deleteModalBody()}
        </CustomModal>
      </SafeAreaView>
    </Box>
  );
};
