import React, {useEffect, useMemo} from 'react';
import {
  Box,
  Button,
  ButtonText,
  FormControl,
  FormControlLabel,
  FormControlLabelText,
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
  Text,
  VStack,
  Input,
  InputField,
} from '@gluestack-ui/themed';
import {CustomButton} from '../../CustomButton';
import {useLazyGetLeadLyftCategoriesQuery} from '../../../feature/leadLyftApi';
import {useGetUserQuery} from '../../../feature/authApi';

type FormData = {
  id: string;
  score10: string;
  score0: string;
  leadLyftCatId: number;
};

type CardProps = {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  handleSubmit: () => void;
  isLoading: boolean;
  actionType: string;
  onCancel: () => void;
};

export const TenByTenModal: React.FC<CardProps> = ({
  formData,
  setFormData,
  handleSubmit,
  isLoading,
  actionType,
  onCancel
}) => {
  const [getCategories, {data: categories}] =
    useLazyGetLeadLyftCategoriesQuery<any>();
  const {data: user} = useGetUserQuery<any>();
  useEffect(() => {
    if (user?.user?.id) {
      getCategories({id: user?.user?.id});
    }
  }, [categories]);

  const categoriesList = categories?.map((cat: any) => ({
    label: cat.leadLyftCatName,
    value: cat.id,
  }));

  const selectedLabel = useMemo(() => {
    const selectedCategory = categoriesList?.find(
      (cat: any) => cat.value === formData.leadLyftCatId,
    );
    return selectedCategory ? selectedCategory.label : 'Select option';
  }, [categoriesList, formData.leadLyftCatId]);
  

  return (
    <Box flex={1}>
      <Text fontFamily="Poppins-Bold" fontWeight={'$bold'} color="#363636">
        {actionType === 'update' ? 'Update' : 'Add New Goal'}
      </Text>
      <VStack>
        <FormControl isRequired mt={'$4'}>
          <FormControlLabel>
            <FormControlLabelText
              fontFamily="Poppins-Light"
              fontWeight={400}
              fontSize={'$sm'}
              color="#959595">
              Category
            </FormControlLabelText>
          </FormControlLabel>
          <Select
            w={'100%'}
            mt={'$2'}
            selectedValue={formData.leadLyftCatId.toString()}
            onValueChange={value =>
              setFormData((prev: any) => ({...prev, leadLyftCatId: value}))
            }>
            <SelectTrigger
              variant="outline"
              size="md"
              bg={'$white'}
              borderColor="#E3E9FF"
              borderRadius={12}
              height={44}>
              <SelectInput placeholder="Select option" value={selectedLabel} />
              <Icon as={ChevronDownIcon} mr={'$3'} />
            </SelectTrigger>
            <SelectPortal>
              <SelectBackdrop />
              <SelectContent>
                <SelectDragIndicatorWrapper>
                  <SelectDragIndicator />
                </SelectDragIndicatorWrapper>
                {categoriesList?.map((item: any, index: number) => (
                  <SelectItem
                    key={index}
                    label={item.label}
                    value={item.value}
                  />
                ))}
              </SelectContent>
            </SelectPortal>
          </Select>
        </FormControl>
        <FormControl isRequired mt={'$4'}>
          <FormControlLabel>
            <FormControlLabelText
              fontFamily="Poppins-Light"
              fontWeight={400}
              fontSize={'$sm'}
              color="#959595">
              What is your 10/10
            </FormControlLabelText>
          </FormControlLabel>
          <Input isRequired borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              autoComplete="off"
              autoCorrect={false}
              autoCapitalize="none"
              placeholder="What is your 10/10 in this category?"
              value={formData.score10}
              onChangeText={text =>
                setFormData((prev: any) => ({...prev, score10: text}))
              }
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
              What is your 0
            </FormControlLabelText>
          </FormControlLabel>
          <Input borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              autoComplete="off"
              autoCorrect={false}
              autoCapitalize="none"
              placeholder="What is your 0 in this category?"
              value={formData.score0}
              onChangeText={text =>
                setFormData((prev: any) => ({...prev, score0: text}))
              }
            />
          </Input>
        </FormControl>

        <HStack justifyContent="space-between" alignItems="center" mt={'$4'}>
          <Button
          onPress={onCancel}
            variant="outline"
            borderColor="#F35B2F"
            borderRadius={'$full'}>
            <ButtonText
              color="#F35B2F"
              fontFamily="Poppins-Light"
              fontWeight={400}>
              Cancel
            </ButtonText>
          </Button>
          <CustomButton
            handleSubmit={handleSubmit}
            title={actionType === 'update' ? 'Update' : 'Add'}
            isLoading={isLoading}
          />
        </HStack>
      </VStack>
    </Box>
  );
};
