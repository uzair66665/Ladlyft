import {Box, Button, Center, Divider, EyeIcon, HStack, Text, VStack} from '@gluestack-ui/themed';
import React from 'react';
import moment from 'moment';

import EditGraySVG from '../../../assets/icons/EditGray';
import TrashSVG from '../../../assets/icons/Trash';

type GoadCardTypes = {
  title: string;
  category: string;
  date: string;
  handleViewGoal: () => void;
  handleGoal: () => void;
  handleDeleteGoal: () => void;
};

export const GoalCard: React.FC<GoadCardTypes> = ({title, category, date, handleViewGoal, handleGoal, handleDeleteGoal}) => {
  return (
    <Box gap='$5' borderWidth={1}
    borderColor="#E3E9FF" p='$3' borderRadius={10}>
      <HStack alignItems="center" justifyContent="space-between" >
        <Text flex={1} fontFamily='Poppins' fontWeight='$medium' fontSize={14} color='#F35B2F'>{title}</Text>
        <HStack space='sm'>
        <Button
        onPress={handleViewGoal}
            w={38}
            h={38}
            borderRadius={'$full'}
            bg={'#F4F7FF'}
            justifyContent="center"
            alignItems="center">
            <EyeIcon color='#5C5E64' />
          </Button>
          <Button
          onPress={handleGoal}
            w={38}
            h={38}
            borderRadius={'$full'}
            bg={'#F4F7FF'}
            justifyContent="center"
            alignItems="center">
            <EditGraySVG />
          </Button>
          <Button
           onPress={handleDeleteGoal}
            w={38}
            h={38}
            borderRadius={'$full'}
            bg={'#F4F7FF'}
            justifyContent="center"
            alignItems="center">
            <TrashSVG />
          </Button>
          
        </HStack>
      </HStack>
      <Center>
      <Divider w='95%' bg="#E3E9FF"/>
      
      </Center>
      <HStack alignItems="center" justifyContent="space-between">
        <VStack>
            <Text fontFamily='Poppins' fontWeight='$medium' fontSize={14}>
                Category
            </Text>
            <Text fontFamily='Poppins-Light' fontSize={14}>{category}</Text>
        </VStack>
        <VStack>
            <Text fontFamily='Poppins' fontWeight='$medium' fontSize={14}>
                Date
            </Text>
            <Text fontFamily='Poppins' fontSize={14}>{moment(date).format('MM/DD/YYYY')}</Text>
        </VStack>
      </HStack>
    </Box>
  );
};
