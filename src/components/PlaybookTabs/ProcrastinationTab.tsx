import {
  ArrowRightIcon,
  Box,
  Button,
  ButtonText,
  Center,
  CheckCircleIcon,
  CheckIcon,
  CloseIcon,
  HStack,
  Icon,
  Input,
  InputField,
  Pressable,
  Spinner,
  Text,
  useToast,
  VStack,
} from '@gluestack-ui/themed';
import React, {useEffect, useState} from 'react';
import {ScrollView} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import {styles} from '../../styles/index.style';
import {Timer} from '../../assets/icons/Timer';
import {useGetUserQuery} from '../../feature/authApi';
import {useLazyGetLeadLyftCategoriesQuery} from '../../feature/leadLyftApi';
import {hexToRgba, isColorLight} from '../../utils';
import {
  useAddProcrasMutation,
  useDeleteProcrasMutation,
  useGetProcrasQuery,
  useUpdateProcrasMutation,
} from '../../feature/playbookApi';
import EditGraySVG from '../../assets/icons/EditGray';
import {ToastMessage} from '../ToastMessage';
import {CustomModal} from '../CustomModal';
import {DeleteModalBody} from './Partial/DeleteModal';
import {useDisclose} from '../../hooks';

export const ProscratinationTab: React.FC<{}> = () => {
  const {data: user} = useGetUserQuery<any>();
  const [getCategories, {data: categories}] =
    useLazyGetLeadLyftCategoriesQuery<any>();
  const {data: procrastination, isLoading} = useGetProcrasQuery<any>();
  const [
    addProcras,
    {data: addData, isSuccess: isAddSuccess, isLoading: isAdding},
  ] = useAddProcrasMutation<any>();
  const [
    deleteProcras,
    {data: deleteData, isSuccess: isDeleted, isLoading: isDeleting},
  ] = useDeleteProcrasMutation<any>();
  const [updateProcras, {data: updateData, isSuccess, isLoading: isUpdating}] =
    useUpdateProcrasMutation<any>();

  const [categoryStats, setCategoryStats] = useState<any>();
  const [overallStats, setOverallStats] = useState<any>();
  const [activeProces, setSetActiveProces] = useState<any>([]);
  const [selectedPro, setSelectedPro] = useState<string>('');
  const [editMode, setEditMode] = useState<boolean>(false);
  const [processDetail, setProcessDetail] = useState<string>('')

  const [state, setState] = useState({
    ProcessDetail: '',
    leadLyftCatId: null,
    leadLyftCatName: '',
  });

  const {
    isOpen: isOpenDelete,
    onClose: onCloseDelete,
    onOpen: onOpenDelete,
  } = useDisclose();

  const Toast = useToast();

  useEffect(() => {
    if (user?.user?.id) {
      getCategories({id: user?.user?.id});
    }
  }, [user]);

  useEffect(() => {
    if (procrastination) {
      setCategoryStats(procrastination?.categoryStats);
      setOverallStats(procrastination?.overallStats);
      setSetActiveProces(procrastination?.activeProces);
    }
  }, [procrastination]);

  const submitTask = async () => {
    if (state.leadLyftCatId === null || state.ProcessDetail === '') {
      return Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage message="Please select a category" status={'error'} />
        ),
      });
    }

    try {
      const payload = {
        ProcesDetail: state.ProcessDetail,
        leadLyftCatId: state.leadLyftCatId,
      };
      await addProcras(payload).unwrap();
      setState({
        ProcessDetail: '',
        leadLyftCatId: null,
        leadLyftCatName: '',
      });
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage message="Task added successfully!" status={'success'} />
        ),
      });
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

  const deleteTask = async () => {
    try {
      const payload = {
        id: selectedPro,
      };
      await deleteProcras(payload).unwrap();
      onCloseDelete();
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage
            message="Task deleted successfully!"
            status={'success'}
          />
        ),
      });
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

  const updateTask = async (id: string) => {
   if(processDetail){
    try {
      const payload = {
        id: id,
        ProcesDetail: processDetail,
      };
      await updateProcras(payload).unwrap();
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage
            message="Task updated successfully!"
            status={'success'}
          />
        ),
      });
      setEditMode(false);
      setProcessDetail('');
      setSelectedPro('');
    } catch (error: any) {
      console.log('error', error);
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage message={`${error.data.message}`} status={'error'} />
        ),
      });
    }
   }
  };

  const SummeryCard: React.FC<{
    colors: string[];
    title: string;
    value: number;
  }> = ({colors, title, value}) => {
    return (
      <LinearGradient
        start={{x: 0, y: 0}}
        end={{x: 0, y: 1}}
        colors={colors}
        style={{borderRadius: 12}}>
        <Center h={150} w="$full">
          <VStack alignItems="center" space="sm">
            <Text
              fontFamily="Poppins"
              fontWeight="$medium"
              color={isColorLight(colors[0]) ? '$black' : '$white'}
              fontSize={18}>
              {title}
            </Text>
            <Text
              fontFamily="Poppins"
              fontWeight="$bold"
              color={isColorLight(colors[0]) ? '$black' : '$white'}
              fontSize={26}>
              {value}
            </Text>
          </VStack>
        </Center>
      </LinearGradient>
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
            <VStack p={'$3'} space="md" w="$full">
              <HStack space="sm">
                <Timer />
                <Text
                  fontFamily="Poppins"
                  fontWeight={'$semibold'}
                  fontSize={20}
                  color="$black">
                  Procrastination Tasks
                </Text>
              </HStack>
              <Center flexDirection="row" flexWrap="wrap" gap={10}>
                {categories?.map((item: any, key: number) => {
                  return (
                    <Pressable
                      key={key}
                      $active-opacity={0.5}
                      borderRadius={10}
                      onPress={() =>
                        setState(prev => ({
                          ...prev,
                          leadLyftCatId: item.id,
                          leadLyftCatName: item.leadLyftCatName,
                        }))
                      }>
                      <LinearGradient
                        start={{x: 0, y: 0}}
                        end={{x: 1, y: 0}}
                        colors={[
                          hexToRgba(item.color, 1.5),
                          hexToRgba(item.color, 0.5),
                        ]}
                        style={styles.dashboard_action_button}>
                        <Text
                          fontFamily="Poppins"
                          fontSize={14}
                          color="$black"
                          textTransform="capitalize">
                          {item.leadLyftCatName}
                        </Text>
                      </LinearGradient>
                    </Pressable>
                  );
                })}
              </Center>
              <HStack w="$full" space="sm" alignItems="center" mt={15}>
                <Input flex={1} borderColor="#e3e9ff" borderRadius={10}>
                  <InputField
                    autoComplete="off"
                    autoCorrect={false}
                    autoCapitalize="none"
                    placeholder={`Add a new ${
                      state.leadLyftCatName ? state.leadLyftCatName : 'task'
                    }`}
                    value={state.ProcessDetail}
                    onChangeText={text =>
                      setState(prev => ({...prev, ProcessDetail: text}))
                    }
                  />
                </Input>
                <Pressable $active-opacity={0.5} onPress={submitTask}>
                  <LinearGradient
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    colors={['#F58222', '#EF4136']}
                    style={styles.dashboard_action_button}>
                    {isAdding ? (
                      <Spinner color="$white" />
                    ) : (
                      <Text
                        fontFamily="Poppins"
                        fontSize={'$xs'}
                        color="$white">
                        Add
                      </Text>
                    )}
                  </LinearGradient>
                </Pressable>
              </HStack>
              {activeProces?.map((item: any, key: number) => {
                const categoryData = item.leadLyftCategory;
                return (
                  <VStack
                    key={key}
                    space="md"
                    borderWidth={1}
                    borderColor="#e3e9ff"
                    borderRadius={10}
                    p={10}>
                    <HStack alignItems="center" space="sm">
                      <Icon as={CheckCircleIcon} color="#F58222" />
                      {editMode && selectedPro === item.id ? (
                        <Input flex={1} variant="underlined">
                          <InputField
                            placeholder={item.ProcesDetail}
                            value={processDetail}
                            onChangeText={text =>setProcessDetail(text)
                            }
                          />
                        </Input>
                      ) : (
                        <Text
                          fontFamily="Poppins"
                          fontSize={14}
                          color="$black"
                          textTransform="capitalize">
                          {item.ProcesDetail}
                        </Text>
                      )}
                    </HStack>
                    <HStack justifyContent="space-between" alignItems="center">
                      <Box>
                        <LinearGradient
                          start={{x: 0, y: 0}}
                          end={{x: 1, y: 0}}
                          colors={[
                            hexToRgba(categoryData.color, 1.5),
                            hexToRgba(categoryData.color, 0.5),
                          ]}
                          style={styles.dashboard_action_button}>
                          <Text
                            fontFamily="Poppins"
                            fontSize={14}
                            textTransform="capitalize">
                            {categoryData.leadLyftCatName}
                          </Text>
                        </LinearGradient>
                      </Box>
                      <HStack space="sm">
                        {editMode && selectedPro === item.id ? (
                          <Pressable
                            onPress={() => {
                              setSelectedPro(item.id);
                              updateTask(item.id);
                            }}
                            $active-opacity={0.5}
                            w={30}
                            h={30}
                            borderRadius={10}
                            bg={'#F4F7FF'}
                            justifyContent="center"
                            alignItems="center">
                            {isUpdating ? <Spinner color="#F58222" /> : <Icon as={CheckIcon} color="#F58222" />}
                          </Pressable>
                        ) : (
                          <Pressable
                            onPress={() => {
                              setSelectedPro(item.id);
                              setEditMode(true);
                            }}
                            $active-opacity={0.5}
                            w={30}
                            h={30}
                            borderRadius={10}
                            bg={'#F4F7FF'}
                            justifyContent="center"
                            alignItems="center">
                            <EditGraySVG color="#F58222" />
                          </Pressable>
                        )}
                        <Pressable
                          onPress={() => {
                            setSelectedPro(item.id);
                            onOpenDelete();
                          }}
                          $active-opacity={0.5}
                          w={30}
                          h={30}
                          borderRadius={10}
                          bg={'#F4F7FF'}
                          justifyContent="center"
                          alignItems="center">
                          <Icon as={CloseIcon} color="#F58222" />
                        </Pressable>
                      </HStack>
                    </HStack>
                  </VStack>
                );
              })}
              <VStack mt={15} space="md">
                <SummeryCard
                  title="Total"
                  value={overallStats?.totalProcs}
                  colors={['#385FF9', '#000000']}
                />
                <SummeryCard
                  title="Total Active"
                  value={activeProces?.length}
                  colors={['#F35B2F', '#000000']}
                />
                <SummeryCard
                  title="Total Done"
                  value={overallStats?.markedOffProcs}
                  colors={['#4ECF2E', '#000000']}
                />
                {categories?.map((item: any, key: number) => {
                  const categoryData = categoryStats?.[item.leadLyftCatName];
                  const taskCount = categoryData
                    ? categoryData?.total - categoryData?.markedOff
                    : 0;
                  return (
                    <SummeryCard
                      key={key}
                      title={item.leadLyftCatName}
                      value={taskCount}
                      colors={[item.color, hexToRgba(item.color, 0.8)]}
                    />
                  );
                })}
              </VStack>
            </VStack>
          </ScrollView>
        )}
      </Box>
      <CustomModal isOpen={isOpenDelete} onClose={onCloseDelete}>
        <DeleteModalBody
          actionName="Task"
          onPressDelete={deleteTask}
          onCancel={onCloseDelete}
          isDeleting={isDeleting}
        />
      </CustomModal>
    </Box>
  );
};
