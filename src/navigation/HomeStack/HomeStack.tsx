import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Home} from '../../screen';
import {CreateNotes} from '../../screen/client/CreateNotes';

const Stack = createNativeStackNavigator();

const HomeStack: React.FC = () => (
  <Stack.Navigator initialRouteName="Home" screenOptions={{headerShown: false}}>
    <Stack.Screen name="Home" component={Home} />
    <Stack.Screen name="CreateNotes" component={CreateNotes} />
  </Stack.Navigator>
);

export default HomeStack;
