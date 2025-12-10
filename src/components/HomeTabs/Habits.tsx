/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useMemo} from 'react';
import {Box, ScrollView, Spinner, useToast} from '@gluestack-ui/themed';
import {useLazyGetClientHabitQuery} from '../../feature/leadLyftApi';
import {ToastMessage} from '../ToastMessage';
import {styles} from '../../styles/index.style';
import {CustomBarChart} from '../CustomBarChart';

export const Habits = () => {
  const [getHabits, {data: habits, isLoading, error}] =
    useLazyGetClientHabitQuery<any>();
  const Toast = useToast();

  useEffect(() => {
    getHabits();
  }, []);

  useEffect(() => {
    if (error) {
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage message={`${error?.data?.message}`} status={'error'} />
        ),
      });
    }
  }, [error]);

  const data = useMemo(() => {
    if (!habits || habits.length === 0) {
      return {labels: [], datasets: []};
    }

    const labels = habits.flatMap((habit: any) => [
      `${habit.habitName}sjkdalsdja lhdslashdlahdlsa sahdashdkla`,
      `${habit.habitName} Goal`,
    ]);

    const habitData = habits.flatMap((habit: any) => [
      habit.habitGoalAchieved,
      habit.habitGoalSet,
    ]);

    const colors = Array.from({length: habitData.length}, (_, index) =>
      index % 2 === 0 ? 'rgba(56, 95, 249, 0.85)' : 'rgba(243, 91, 47, 0.85)',
    );

    return {
      labels: labels,
      datasets: [
        {
          data: habitData,
          colors: colors.map(color => () => color),
        },
      ],
    };
  }, [habits]);

  // const barWidth = screenWidth / data.labels.length;

  return (
    <Box flex={1} bg={'#f8f9ff'}>
      <ScrollView contentContainerStyle={styles.flexGrow}>
        <Box bg={'$white'} borderRadius={20} p={'$4'} mt={'$3'}>
          {isLoading && !habits && !data.datasets.length ? (
            <Spinner />
          ) : (
            <Box height={'$full'} width={'$full'}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <CustomBarChart habits={habits} />
              </ScrollView>
            </Box>
          )}
        </Box>
      </ScrollView>
    </Box>
  );
};
