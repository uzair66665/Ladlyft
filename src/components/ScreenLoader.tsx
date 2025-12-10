/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {Center} from '@gluestack-ui/themed';
import LottieView from 'lottie-react-native';

import lottieAnimation from '../assets/leadLyftLoader.json';

export const ScreenLoader = () => {
  return (
    <Center flex={1}>
      <LottieView
        source={lottieAnimation}
        style={{width: '70%', height: '70%'}}
        autoPlay
        loop={true}
      />
    </Center>
  );
};
