/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import {AdminHome, Company, Quotes, Users} from './src/screen';
import {TabBar} from './src/components';
import {Notifications} from './src/screen/admin/Notifications';
import {Profile} from './src/screen/Profile';

const Tab = createBottomTabNavigator();

const AdminRoutes = () => {
  return (
    <Tab.Navigator
      screenOptions={() => ({
        headerShown: false,
        tabBarActiveTintColor: '#F35B2F',
        tabBarInactiveTintColor: '#75706E',
      })}
      tabBar={props => <TabBar {...props} />}>
      <Tab.Screen name="Home" component={AdminHome} />
      <Tab.Screen name="Users" component={Users} />
      <Tab.Screen name="Company" component={Company} />
      <Tab.Screen name="Quotes" component={Quotes} />
      <Tab.Screen name="Notifications" component={Notifications} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
};

export default AdminRoutes;
