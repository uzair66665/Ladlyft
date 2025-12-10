/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-native/no-inline-styles */
// SplashScreen.tsx
import React, {useEffect} from 'react';
import {Center} from '@gluestack-ui/themed';
import LottieView from 'lottie-react-native';

import lottieAnimation from '../assets/leadLyftLoader.json';

const AnimatedSplashScreen = ({onAnimationEnd}: any) => {
  useEffect(() => {
    const timeout = setTimeout(() => {
      onAnimationEnd();
    }, 2000); // Adjust the duration as needed

    return () => clearTimeout(timeout);
  }, []);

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

export default AnimatedSplashScreen;
