/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import {Actions, Help, Logs, Playbook, Toolbox} from './src/screen';
import {TabBar} from './src/components';
import {Profile} from './src/screen/Profile';
import HomeStack from './src/navigation/HomeStack/HomeStack';

const Tab = createBottomTabNavigator();

const TabRoutes = () => {
  return (
    <Tab.Navigator
      screenOptions={() => ({
        headerShown: false,
        tabBarActiveTintColor: '#F35B2F',
        tabBarInactiveTintColor: '#75706E',
      })}
      tabBar={props => <TabBar {...props} />}>
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Toolbox" component={Toolbox} />
      <Tab.Screen name="Logs" component={Logs} />
      <Tab.Screen name="Tasks" component={Actions} />
      <Tab.Screen name="Playbook" component={Playbook} />
      <Tab.Screen name="Help" component={Help} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
};

export default TabRoutes;
