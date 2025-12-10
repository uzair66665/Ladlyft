import React from 'react';
import {Pressable, Spinner, Text} from '@gluestack-ui/themed';
import LinearGradient from 'react-native-linear-gradient';

import {styles} from '../styles/index.style';

interface ICustomButton {
  handleSubmit: any;
  isLoading: boolean;
  title: string;
}

export const CustomButton = ({
  handleSubmit,
  isLoading,
  title,
}: ICustomButton) => {
  return (
    <Pressable onPress={handleSubmit}>
      <LinearGradient
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        colors={['#F58222', '#EF4136']}
        style={styles.gradient_button}>
        {isLoading ? (
          <Spinner color={'#ffffff'} />
        ) : (
          <Text
            fontFamily="Poppins-Light"
            fontWeight={'$light'}
            color={'$white'}
            textAlign="center">
            {title}
          </Text>
        )}
      </LinearGradient>
    </Pressable>
  );
};
