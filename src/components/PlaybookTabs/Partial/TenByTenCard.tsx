import {
  Box,
  Button,
  Center,
  Divider,
  EyeIcon,
  HStack,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import React from 'react';
import moment from 'moment';

import EditGraySVG from '../../../assets/icons/EditGray';
import TrashSVG from '../../../assets/icons/Trash';

type GoadCardTypes = {
  title: string;
  category: string;
  handleView: () => void;
  handleEdit: () => void;
  handleDelete: () => void;
};

export const TenByTenCard: React.FC<GoadCardTypes> = ({
  title,
  category,
  handleView,
  handleEdit,
  handleDelete,
}) => {
  return (
    <Box
      gap="$5"
      borderWidth={1}
      borderColor="#E3E9FF"
      p="$3"
      borderRadius={10}>
    <Text fontFamily='Poppins' fontWeight='$medium' fontSize={14} color='#F35B2F'>{title}</Text>
      <Center>
        <Divider w="95%" bg="#E3E9FF" />
      </Center>
      <HStack alignItems="center" justifyContent="space-between">
        <VStack>
          <Text fontFamily="Poppins" fontWeight="$medium" fontSize={14}>
            Category
          </Text>
          <Text fontFamily="Poppins-Light" fontSize={14}>
            {category}
          </Text>
        </VStack>
        <HStack space="sm">
          <Button
            onPress={handleView}
            w={38}
            h={38}
            borderRadius={'$full'}
            bg={'#F4F7FF'}
            justifyContent="center"
            alignItems="center">
            <EyeIcon color="#5C5E64" />
          </Button>
          <Button
            onPress={handleEdit}
            w={38}
            h={38}
            borderRadius={'$full'}
            bg={'#F4F7FF'}
            justifyContent="center"
            alignItems="center">
            <EditGraySVG />
          </Button>
          <Button
            onPress={handleDelete}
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
    </Box>
  );
};
