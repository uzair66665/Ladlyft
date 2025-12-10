import React, {useEffect, useMemo} from 'react';
import {
  Box,
  Button,
  ButtonText,
  FormControl,
  FormControlLabel,
  FormControlLabelText,
  HStack,
  Input,
  InputField,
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
  Pressable,
  CalendarDaysIcon,
} from '@gluestack-ui/themed';
import {CustomButton} from '../../CustomButton';
import {useLazyGetLeadLyftCategoriesQuery} from '../../../feature/leadLyftApi';
import {useGetUserQuery} from '../../../feature/authApi';
import moment from 'moment';
import {useDisclose} from '../../../hooks';
import DateTimePicker from 'react-native-ui-datepicker';

type FormData = {
  id: string;
  name: string;
  goalDate: string;
  goalDetails: string;
  habits: string;
  comments: string;
  supportSystem: string;
  leadLyftCatId: number;
  directions: string;
};

type CardProps = {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  handleSubmit: () => void;
  isLoading: boolean;
  actionType: string;
  onCancel: () => void;
};

export const GoalModal: React.FC<CardProps> = ({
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

  const {isOpen, onToggle} = useDisclose();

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
              Goal Title
            </FormControlLabelText>
          </FormControlLabel>
          <Input borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              autoComplete="off"
              autoCorrect={false}
              autoCapitalize="none"
              value={formData.name}
              onChangeText={text =>
                setFormData((prev: any) => ({...prev, name: text}))
              }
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
              Goal Date
            </FormControlLabelText>
          </FormControlLabel>
          <Pressable
            borderWidth={1}
            borderRadius={10}
            borderColor={'#e3e9ff'}
            p={'$3'}
            onPress={onToggle}>
            <HStack justifyContent="space-between" alignItems="center">
              <Text>{moment(formData.goalDate).format('MM/DD/YYYY')}</Text>
              <CalendarDaysIcon />
            </HStack>
          </Pressable>
          {isOpen ? (
            <Box bg={'$white'} w={'100%'} p={'$3'} borderRadius={20}>
              <DateTimePicker
                mode="single"
                date={new Date(formData.goalDate)}
                onChange={(params: any) => {
                  setFormData((prev: any) => ({
                    ...prev,
                    goalDate: moment(`${params?.date}`).toISOString(),
                  }));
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
              Goal Category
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
              Goal Details
            </FormControlLabelText>
          </FormControlLabel>
          <Input isRequired borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              autoComplete="off"
              autoCorrect={false}
              autoCapitalize="none"
              placeholder="What do you need to be accomplish this goal?"
              value={formData.goalDetails}
              onChangeText={text =>
                setFormData((prev: any) => ({...prev, goalDetails: text}))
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
              Habits
            </FormControlLabelText>
          </FormControlLabel>
          <Input borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              autoComplete="off"
              autoCorrect={false}
              autoCapitalize="none"
              placeholder="What habbit would you like to develop to accomplish this goal?"
              value={formData.habits}
              onChangeText={text =>
                setFormData((prev: any) => ({...prev, habits: text}))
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
              Directions
            </FormControlLabelText>
          </FormControlLabel>
          <Input borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              autoComplete="off"
              autoCorrect={false}
              autoCapitalize="none"
              value={formData.directions}
              placeholder="What distractions would you like to remove to achieve this goal?"
              onChangeText={text =>
                setFormData((prev: any) => ({...prev, directions: text}))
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
              Support System
            </FormControlLabelText>
          </FormControlLabel>
          <Input borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              autoComplete="off"
              autoCorrect={false}
              autoCapitalize="none"
              placeholder="Support System to help you accomplish this goal?"
              value={formData.supportSystem}
              onChangeText={text =>
                setFormData((prev: any) => ({...prev, supportSystem: text}))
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
              Comments
            </FormControlLabelText>
          </FormControlLabel>
          <Input borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              autoComplete="off"
              autoCorrect={false}
              autoCapitalize="none"
              placeholder="Additional comments related to the goal."
              value={formData.comments}
              onChangeText={text =>
                setFormData((prev: any) => ({...prev, comments: text}))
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
