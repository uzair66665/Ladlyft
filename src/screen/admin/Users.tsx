/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useMemo, useState} from 'react';
import {
  Box,
  Text,
  HStack,
  useToast,
  Button,
  ButtonText,
  ButtonIcon,
  AddIcon,
  FormControl,
  FormControlLabel,
  FormControlLabelText,
  Input,
  InputField,
  InputSlot,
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
import {SafeAreaView} from 'react-native';

import {styles} from '../../styles/index.style';
import {UserAvatar} from '../../components/UserAvatar';
import {useGetUserQuery, useRegisterMutation} from '../../feature/authApi';
import {ToastMessage} from '../../components/ToastMessage';
import {useCreateUserMutation, useGetUsersQuery} from '../../feature/usersApi';
import {useGetCompaniesQuery} from '../../feature/companyApi';
import {Admin, Client, Coach, Corporate} from '../../components/UserTabs';
import {useDisclose} from '../../hooks';
import {CustomModal} from '../../components';
import EmailSVG from '../../assets/icons/Email';
import PersonSVG from '../../assets/icons/Person';
import PassVisibleSVG from '../../assets/icons/PasswordVisible';
import PassHiddenSVG from '../../assets/icons/PasswordHidden';
import {CustomButton} from '../../components/CustomButton';
import {CompanyModal} from '../../components/CompanyModal';
import {DepartmentModal} from '../../components/DepartmentModal';

export const Users = () => {
  const [index, setIndex] = useState(0);
  const {isOpen, onClose, onOpen} = useDisclose();
  const {
    isOpen: isCompOpen,
    onClose: onCompClose,
    onOpen: onCompOpen,
  } = useDisclose();
  const {
    isOpen: isDepartOpen,
    onClose: onDepartClose,
    onOpen: onDepartOpen,
  } = useDisclose();
  const Toast = useToast();
  const [routes] = useState([
    {key: 'client', title: 'Client'},
    {key: 'coach', title: 'Coach'},
    {key: 'corporate', title: 'Corporate'},
    {key: 'admin', title: 'Admin'},
  ]);
  const [formData, setFormData] = useState<any>(null);
  const [showPassword, setShowPassword] = useState(false);
  const {data, isLoading: isUsers} = useGetUserQuery<any>();
  const {
    data: companies,
    isLoading: isCompanies,
    refetch,
  } = useGetCompaniesQuery<any>();
  const {
    data: users,
    error: usersError,
    refetch: usersRefetch,
  } = useGetUsersQuery<any>();
  const [register, {data: authData, error, isLoading}] =
    useRegisterMutation<any>();
  const [
    createUser,
    {data: userData, error: createError, isLoading: isCreating},
  ] = useCreateUserMutation<any>();

  const showToast = (title: string, status: string) => {
    Toast.show({
      placement: 'top',
      render: () => <ToastMessage message={title} status={status} />,
    });
  };

  useEffect(() => {
    if (usersError?.data?.message) {
      showToast(usersError?.data?.message, 'error');
    } else if (error?.data?.message) {
      showToast(error?.data?.message, 'error');
    } else if (createError?.data?.message) {
      showToast(createError?.data?.message, 'error');
    }
  }, [usersError, error, createError]);

  useEffect(() => {
    if (authData) {
      showToast('User add successfully', 'success');
      onClose();
    } else if (userData) {
      showToast('User add successfully', 'success');
      onClose();
    }
    if (authData || userData) {
      usersRefetch();
    }
  }, [authData, userData]);

  const renderTabBar = () => {
    return (
      <HStack>
        {routes.map((route: any, i: any) => {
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

  const handleState = () => {
    setShowPassword(showState => {
      return !showState;
    });
  };

  const handleInputChange = (key: string, value: any) => {
    setFormData((prevState: any) => ({
      ...prevState,
      [key]: value,
    }));
  };

  const updatedCompanies = useMemo(() => {
    if (companies) {
      return companies.filter((comp: any) => comp.companyCode);
    }
  }, [companies]);

  const handleSubmit = () => {
    let newData = {...formData};
    if (formData?.role === 'COACH') {
      delete newData?.companyCode;
      delete newData?.departmentId;
      createUser(newData);
    } else if (formData?.role === 'CORPORATE') {
      delete newData?.departmentId;
      newData.companyId = updatedCompanies.find(
        (val: any) => val.companyCode === newData?.companyCode,
      )?.id;
      delete newData?.companyCode;
      createUser(newData);
    } else {
      register(formData);
    }
  };

  const modalBody = () => {
    return (
      <Box>
        <Text
          fontFamily="Poppins-Bold"
          fontWeight={'$bold'}
          color={'$black'}
          fontSize={'$lg'}>
          Add New User
        </Text>
        <FormControl mt={'$2'} isRequired>
          <FormControlLabel>
            <FormControlLabelText
              color={'#959595'}
              fontFamily="Poppins-Light"
              fontWeight={'$light'}>
              First Name
            </FormControlLabelText>
          </FormControlLabel>
          <Input bg={'$white'} borderColor="#E3E9FF" borderRadius={12}>
            <InputField
              value={formData?.firstName}
              onChangeText={value => handleInputChange('firstName', value)}
            />
            <InputSlot mr={'$4'}>
              <PersonSVG color="#87807D" />
            </InputSlot>
          </Input>
        </FormControl>
        <FormControl mt={'$2'} isRequired>
          <FormControlLabel>
            <FormControlLabelText
              color={'#959595'}
              fontFamily="Poppins-Light"
              fontWeight={'$light'}>
              Last Name
            </FormControlLabelText>
          </FormControlLabel>
          <Input bg={'$white'} borderColor="#E3E9FF" borderRadius={12}>
            <InputField
              value={formData?.lastName}
              onChangeText={value => handleInputChange('lastName', value)}
            />
            <InputSlot mr={'$4'}>
              <PersonSVG color="#87807D" />
            </InputSlot>
          </Input>
        </FormControl>
        <FormControl mt={'$2'} isRequired>
          <FormControlLabel>
            <FormControlLabelText
              color={'#959595'}
              fontFamily="Poppins-Light"
              fontWeight={'$light'}>
              Email
            </FormControlLabelText>
          </FormControlLabel>
          <Input bg={'$white'} borderColor="#E3E9FF" borderRadius={12}>
            <InputField
              autoCapitalize="none"
              keyboardType={'email-address'}
              size="md"
              value={formData?.email}
              onChangeText={value => handleInputChange('email', value)}
            />
            <InputSlot mr={'$4'}>
              <EmailSVG />
            </InputSlot>
          </Input>
        </FormControl>
        <FormControl mt={'$2'} isRequired>
          <FormControlLabel>
            <FormControlLabelText
              color={'#959595'}
              fontFamily="Poppins-Light"
              fontWeight={'$light'}>
              Password
            </FormControlLabelText>
          </FormControlLabel>
          <Input bg={'$white'} borderColor="#E3E9FF" borderRadius={12}>
            <InputField
              type={showPassword ? 'text' : 'password'}
              value={formData?.password}
              onChangeText={value => handleInputChange('password', value)}
            />
            <InputSlot pr="$3" onPress={handleState}>
              {!showPassword ? <PassVisibleSVG /> : <PassHiddenSVG />}
            </InputSlot>
          </Input>
        </FormControl>
        <FormControl mt={'$2'}>
          <FormControlLabel>
            <FormControlLabelText
              color={'#959595'}
              fontFamily="Poppins-Light"
              fontWeight={'$light'}>
              Select User Role
            </FormControlLabelText>
          </FormControlLabel>
          <Select
            selectedValue={formData?.role}
            onValueChange={value => handleInputChange('role', value)}>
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
                <SelectItem value="COACH" label="Coach" />
                <SelectItem value="CLIENT" label="Client" />
                <SelectItem value="CORPORATE" label="Corporate" />
              </SelectContent>
            </SelectPortal>
          </Select>
        </FormControl>
        {formData?.role === 'CLIENT' || formData?.role === 'CORPORATE' ? (
          <Box>
            <Button
              variant="link"
              mt={'$2'}
              alignSelf="flex-end"
              size={'sm'}
              onPress={onCompOpen}>
              <ButtonText fontFamily="Poppins" color={'#F35B2F'}>
                Add new company
              </ButtonText>
            </Button>
            <FormControl mt={'$2'}>
              <FormControlLabel>
                <FormControlLabelText
                  color={'#959595'}
                  fontFamily="Poppins-Light"
                  fontWeight={'$light'}>
                  Select Company
                </FormControlLabelText>
              </FormControlLabel>
              <Select
                selectedValue={formData?.companyCode}
                onValueChange={value =>
                  handleInputChange('companyCode', value)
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
                    {updatedCompanies &&
                      updatedCompanies.map((company: any, i: number) => (
                        <SelectItem
                          key={i}
                          value={company?.companyCode}
                          label={company.companyName}
                        />
                      ))}
                  </SelectContent>
                </SelectPortal>
              </Select>
            </FormControl>
          </Box>
        ) : null}
        {formData?.role === 'CLIENT' && formData?.companyCode ? (
          <Box>
            <Button
              variant="link"
              mt={'$2'}
              alignSelf="flex-end"
              size={'sm'}
              onPress={onDepartOpen}>
              <ButtonText fontFamily="Poppins" color={'#F35B2F'}>
                Add new deprtment
              </ButtonText>
            </Button>
            <FormControl mt={'$2'}>
              <FormControlLabel>
                <FormControlLabelText
                  color={'#959595'}
                  fontFamily="Poppins-Light"
                  fontWeight={'$light'}>
                  Select Department
                </FormControlLabelText>
              </FormControlLabel>
              <Select
                selectedValue={formData?.departmentId}
                onValueChange={value =>
                  handleInputChange('departmentId', value)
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
                    {formData.companyCode &&
                      updatedCompanies
                        .find(
                          (value: any) =>
                            value.companyCode === formData.companyCode,
                        )
                        ?.departments.map((depart: any, i: number) => (
                          <SelectItem
                            key={i}
                            value={depart?.id}
                            label={depart.departmentName}
                          />
                        ))}
                  </SelectContent>
                </SelectPortal>
              </Select>
            </FormControl>
          </Box>
        ) : null}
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
            handleSubmit={() => handleSubmit}
            isLoading={isLoading || isCreating}
            title={'Add'}
          />
        </HStack>
      </Box>
    );
  };

  return (
    <Box flex={1} bg={'#f8f9ff'}>
      <SafeAreaView style={styles.flex}>
        <Box flex={1} py={'$6'} pb={'$10'} px={'$4'}>
          <HStack justifyContent="flex-end">
            <UserAvatar data={data} />
          </HStack>
          <HStack justifyContent="space-between" alignItems="center">
            <Text
              fontFamily="Poppins-Bold"
              fontWeight={'$bold'}
              color={'$black'}
              fontSize={'$xl'}>
              All Users
            </Text>
            <Button bg={'transparent'} onPress={onOpen}>
              <ButtonIcon as={AddIcon} color={'#f25b2e'} />
              <ButtonText color={'#f25b2e'}>Add New User</ButtonText>
            </Button>
          </HStack>
          <Box flex={1} my={'$3'} mb={'$8'}>
            {renderTabBar()}
            {index === 0 ? (
              <Client
                data={users?.filter((user: any) => user.role === 'CLIENT')}
                isLoading={isUsers || isCompanies}
              />
            ) : index === 1 ? (
              <Coach
                data={users?.filter((user: any) => user.role === 'COACH')}
                isLoading={isUsers}
              />
            ) : index === 2 ? (
              <Corporate
                data={users?.filter((user: any) => user.role === 'CORPORATE')}
                isLoading={isUsers}
              />
            ) : (
              <Admin
                data={users?.filter((user: any) => user.role === 'ADMIN')}
                isLoading={isUsers}
              />
            )}
          </Box>
        </Box>
        <CustomModal isOpen={isOpen} onClose={onClose}>
          {modalBody()}
        </CustomModal>
        <CompanyModal
          isOpen={isCompOpen}
          onClose={onCompClose}
          refetch={refetch}
        />
        <DepartmentModal
          isOpen={isDepartOpen}
          onClose={onDepartClose}
          refetch={refetch}
          companies={updatedCompanies}
        />
      </SafeAreaView>
    </Box>
  );
};
