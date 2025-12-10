/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react';
import {
  Box,
  Text,
  FormControl,
  FormControlLabel,
  FormControlLabelText,
  Input,
  InputField,
  InputSlot,
  ButtonText,
  Button,
  HStack,
  useToast,
} from '@gluestack-ui/themed';
import {CustomModal} from './CustomModal';
import BuildingSVG from '../assets/icons/Building';
import {CustomButton} from './CustomButton';
import {useCreateCompanyMutation} from '../feature/companyApi';
import {ToastMessage} from './ToastMessage';

export const CompanyModal = ({isOpen, onClose, refetch}: any) => {
  const [formData, setFormData] = useState<any>(null);
  const Toast = useToast();
  const [createCompany, {data, error, isLoading}] =
    useCreateCompanyMutation<any>();

  const showToast = (title: string, status: string) => {
    Toast.show({
      placement: 'top',
      render: () => <ToastMessage message={title} status={status} />,
    });
  };

  useEffect(() => {
    if (error?.data?.message) {
      showToast(error?.data?.message, 'error');
    }
  }, [error]);

  useEffect(() => {
    if (data) {
      showToast('Company Added Successfully', 'success');
      onClose();
      refetch();
    }
  }, [data]);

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
          fontSize={'$lg'}
          color={'$black'}>
          Add new company
        </Text>
        <FormControl mt={'$2'} isRequired>
          <FormControlLabel>
            <FormControlLabelText
              color={'#959595'}
              fontFamily="Poppins-Light"
              fontWeight={'$light'}>
              Company Name
            </FormControlLabelText>
          </FormControlLabel>
          <Input bg={'$white'} borderColor="#E3E9FF" borderRadius={12}>
            <InputField
              value={formData?.companyName}
              onChangeText={value => handleInputChange('companyName', value)}
            />
            <InputSlot mr={'$4'}>
              <BuildingSVG width={18} height={18} />
            </InputSlot>
          </Input>
        </FormControl>
        <FormControl mt={'$2'} isRequired>
          <FormControlLabel>
            <FormControlLabelText
              color={'#959595'}
              fontFamily="Poppins-Light"
              fontWeight={'$light'}>
              Company Code
            </FormControlLabelText>
          </FormControlLabel>
          <Input bg={'$white'} borderColor="#E3E9FF" borderRadius={12}>
            <InputField
              value={formData?.companyCode}
              onChangeText={value => handleInputChange('companyCode', value)}
            />
            <InputSlot mr={'$4'}>
              <BuildingSVG width={18} height={18} />
            </InputSlot>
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
            handleSubmit={() => createCompany(formData)}
            isLoading={isLoading}
            title={'Add'}
          />
        </HStack>
      </Box>
    );
  };
  return (
    <CustomModal isOpen={isOpen} onClose={onClose}>
      {modalBody()}
    </CustomModal>
  );
};
