/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react';
import {
  Box,
  Text,
  HStack,
  Button,
  ButtonText,
  Switch,
} from '@gluestack-ui/themed';
import {SafeAreaView} from 'react-native';
import {TabView, SceneMap} from 'react-native-tab-view';

import {styles} from '../../styles/index.style';
import {UserAvatar} from '../../components/UserAvatar';
import {useGetUserQuery} from '../../feature/authApi';
import {Consistency, Actions as TaskActions} from '../../components/TaskTabs';
import {useLazyGetClientHabitsQuery} from '../../feature/habitsApi';
import {useLazyGetClientActionsQuery} from '../../feature/actionsApi';

// Move renderScene outside of the component
const renderScene = (
  getHabits: any,
  habits: any,
  isLoading: boolean,
  error: any,
  toggle: boolean,
  getActions: any,
  actions: any,
  isActions: boolean,
  actionsError: any,
) =>
  SceneMap({
    consistency: () => (
      <Consistency
        getHabits={getHabits}
        habits={habits}
        isLoading={isLoading}
        error={error}
        toggle={toggle}
      />
    ),
    actions: () => (
      <TaskActions
        getActions={getActions}
        actions={actions}
        isLoading={isActions}
        error={actionsError}
        toggle={toggle}
      />
    ),
  });

export const Actions = () => {
  const [index, setIndex] = useState(0);
  const [toggle, setToggle] = useState(false);
  const [routes] = useState([
    {key: 'consistency', title: 'Consistency'},
    {key: 'actions', title: 'Actions'},
  ]);
  const {data} = useGetUserQuery<any>();
  const [getHabits, {data: habits, isLoading, error}] =
    useLazyGetClientHabitsQuery<any>();
  const [
    getActions,
    {data: actions, isLoading: isActions, error: actionsError},
  ] = useLazyGetClientActionsQuery<any>();

  // Fetch habits only on mount (empty dependency array)
  useEffect(() => {
    getHabits({isArchived: toggle});
    getActions({isArchived: toggle});
  }, []); // Ensure this runs only once on mount

  const renderTabBar = (props: any) => {
    return (
      <HStack>
        {props.navigationState.routes.map((route: any, i: any) => {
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
                size={'sm'}>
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

  return (
    <Box flex={1} bg={'#f8f9ff'} p={'$6'}>
      <SafeAreaView style={styles.flex}>
        <HStack justifyContent="flex-end" alignItems="center">
          <UserAvatar data={data} />
        </HStack>
        <HStack justifyContent="flex-end" alignItems="center" mt={'$3'}>
          <HStack alignItems="center" space={'sm'}>
            <Text
              fontFamily="Poppins-Light"
              fontWeight={'$normal'}
              color="#363636">
              Show Archived Tasks
            </Text>
            <Switch
              size="sm"
              value={toggle}
              onToggle={value => {
                setToggle(value);
                if (index === 0) {
                  getHabits({isArchived: value});
                } else {
                  getActions({isArchived: value});
                }
              }}
            />
          </HStack>
        </HStack>
        <Box flex={1} mt={'$4'}>
          <TabView
            navigationState={{index, routes}}
            renderScene={renderScene(
              getHabits,
              habits,
              isLoading,
              error,
              toggle,
              getActions,
              actions,
              isActions,
              actionsError,
            )} // Use the updated renderScene
            renderTabBar={renderTabBar}
            onIndexChange={setIndex}
            swipeEnabled={false}
          />
        </Box>
      </SafeAreaView>
    </Box>
  );
};
