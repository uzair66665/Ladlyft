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
import {CustomModal} from './CustomModal';
import {CustomButton} from './CustomButton';
import {useCreateDepartmentMutation} from '../feature/companyApi';
import {ToastMessage} from './ToastMessage';
import PeopleSVG from '../assets/icons/People';

export const DepartmentModal = ({isOpen, onClose, refetch, companies}: any) => {
  const [formData, setFormData] = useState<any>(null);
  const Toast = useToast();
  const [createDepartment, {data, error, isLoading}] =
    useCreateDepartmentMutation<any>();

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
      showToast('Department Added Successfully', 'success');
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
          Add Department
        </Text>
        <FormControl mt={'$2'} isRequired>
          <FormControlLabel>
            <FormControlLabelText
              color={'#959595'}
              fontFamily="Poppins-Light"
              fontWeight={'$light'}>
              Select Company
            </FormControlLabelText>
          </FormControlLabel>
          <Select
            selectedValue={formData?.companyId}
            onValueChange={value => handleInputChange('companyId', value)}>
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
                {companies &&
                  companies.map((company: any, i: number) => (
                    <SelectItem
                      key={i}
                      value={company?.id}
                      label={company.companyName}
                    />
                  ))}
              </SelectContent>
            </SelectPortal>
          </Select>
        </FormControl>
        <FormControl mt={'$2'} isRequired>
          <FormControlLabel>
            <FormControlLabelText
              color={'#959595'}
              fontFamily="Poppins-Light"
              fontWeight={'$light'}>
              Department Name
            </FormControlLabelText>
          </FormControlLabel>
          <Input bg={'$white'} borderColor="#E3E9FF" borderRadius={12}>
            <InputField
              value={formData?.departmentName}
              onChangeText={value => handleInputChange('departmentName', value)}
            />
            <InputSlot mr={'$4'}>
              <PeopleSVG width={18} height={18} />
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
            handleSubmit={() => createDepartment(formData)}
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
