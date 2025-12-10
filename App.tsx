/* eslint-disable react-hooks/exhaustive-deps */
/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useEffect, useState} from 'react';
import './src/utils/momentConfigs';
import {GluestackUIProvider} from '@gluestack-ui/themed';
import {config} from '@gluestack-ui/config';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Provider} from 'react-redux';
import SplashScreen from 'react-native-splash-screen'; // Import the splash screen package

import {store} from './src/app/store';
import {ForgotPassword, Login, SignUp} from './src/screen';
import TabRoutes from './TabRoutes';
import {AuthProvider, useAuth} from './src/context/AuthContext';
import {useLazyGetUserQuery} from './src/feature/authApi';
import AdminRoutes from './AdminRoutes';
import AnimatedSplashScreen from './src/screen/SplashScreen';
import {ScreenLoader} from './src/components/ScreenLoader';

const Stack = createNativeStackNavigator();

const AuthStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Login"
      component={Login}
      options={{headerShown: false}}
    />
    <Stack.Screen
      name="SignUp"
      component={SignUp}
      options={{headerShown: false}}
    />
    <Stack.Screen
      name="ForgotPassword"
      component={ForgotPassword}
      options={{headerShown: false}}
    />
  </Stack.Navigator>
);

const AppStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Main"
      component={TabRoutes}
      options={{headerShown: false}}
    />
  </Stack.Navigator>
);

const AdminStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Main"
      component={AdminRoutes}
      options={{headerShown: false}}
    />
  </Stack.Navigator>
);

const AppNavigation = () => {
  const {isAuthenticated}: any = useAuth();
  const [getUser, {data}] = useLazyGetUserQuery<any>();

  const [isSplashVisible, setSplashVisible] = useState(true);

  const handleAnimationEnd = () => {
    setSplashVisible(false);
  };

  const linkConfig = {
    screens: {
      Login: 'Login',
      ForgotPassword: 'ForgotPassword',
    },
  };

  const linking = {
    prefixes: ['leadlyft://', 'https://orca-app-dg3kg.ondigitalocean.app/'],
    config: linkConfig,
  };

  useEffect(() => {
    // Hide the native splash screen when the app mounts and animated splash screen loads
    SplashScreen.hide(); // Call to hide native iOS splash screen
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      getUser();
    }
  }, [isAuthenticated]);

  if (isSplashVisible) {
    return <AnimatedSplashScreen onAnimationEnd={handleAnimationEnd} />;
  } else {
    return (
      <NavigationContainer linking={linking}>
        {isAuthenticated ? (
          data?.user?.role === 'CLIENT' ? (
            <AppStack />
          ) : data?.user?.role === 'ADMIN' ? (
            <AdminStack />
          ) : (
            <ScreenLoader />
          )
        ) : (
          <AuthStack />
        )}
      </NavigationContainer>
    );
  }
};

const App = () => {
  return (
    <Provider store={store}>
      <AuthProvider>
        <GluestackUIProvider config={config}>
          <AppNavigation />
        </GluestackUIProvider>
      </AuthProvider>
    </Provider>
  );
};

export default App;
