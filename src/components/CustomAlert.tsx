import React from 'react';
import {HStack, Text} from '@gluestack-ui/themed';
import AlertSVG from '../assets/icons/Alert';

export const CustomAlert = ({title}: {title: string}) => {
  return (
    <HStack space={'sm'} bg={'#f25b2e'} p={'$2'} w={'$full'} borderRadius={16}>
      <AlertSVG />
      <Text
        fontFamily="Poppins"
        fontWeight={'$normal'}
        color={'$white'}
        width={'90%'}>
        {title}
      </Text>
    </HStack>
  );
};
