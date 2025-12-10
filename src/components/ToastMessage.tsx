import React from 'react';
import {HStack, Text} from '@gluestack-ui/themed';

import ErrorSVG from '../assets/icons/Error';
import SuccessSVG from '../assets/icons/Success';

export const ToastMessage = ({
  message,
  status,
}: {
  message: string;
  status: string;
}) => {
  return (
    <HStack
      alignItems="center"
      space="md"
      bg={'$white'}
      p={'$2'}
      borderRadius={'$lg'}>
      {status === 'error' && <ErrorSVG />}
      {status === 'success' && <SuccessSVG />}
      <Text width={'80%'} textAlign="center">
        {message}
      </Text>
    </HStack>
  );
};
