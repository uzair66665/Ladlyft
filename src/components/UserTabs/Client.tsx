import React, {useState} from 'react';
import {
  Box,
  Text,
  Input,
  InputSlot,
  InputField,
  SearchIcon,
  HStack,
  Button,
  Divider,
  Spinner,
  FlatList,
} from '@gluestack-ui/themed';
import {startCase, truncate} from 'lodash';

import EditGraySVG from '../../assets/icons/EditGray';
import TrashSVG from '../../assets/icons/Trash';

export const Client = ({data, isLoading}: any) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = data?.filter((user: any) =>
    `${user.firstName} ${user.email}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase()),
  );

  const renderItem = (item: any, index: number) => {
    return (
      <Box
        key={index}
        borderWidth={1}
        borderColor="#eff2f8"
        borderRadius={16}
        p={'$3'}
        mt={'$3'}>
        <Box>
          <HStack alignItems={'center'} space={'xs'}>
            <Text
              color={'#f4623a'}
              fontFamily="Poppins-Bold"
              fontWeight={'$bold'}
              fontSize={'$md'}>
              {startCase(item?.firstName?.toLowerCase())}
            </Text>
            <Text
              color={'#f4623a'}
              fontFamily="Poppins-Bold"
              fontWeight={'$bold'}
              fontSize={'$md'}>
              {startCase(item?.lastName?.toLowerCase())}
            </Text>
          </HStack>
          <Text
            color={'#959595'}
            fontFamily="Poppins"
            fontSize={'$sm'}
            fontWeight={'$normal'}>
            {item?.email}
          </Text>
        </Box>
        <HStack
          alignItems="center"
          space={'xs'}
          mt={'$2'}
          justifyContent="flex-end">
          <Button
            w={38}
            h={38}
            borderRadius={'$full'}
            bg={'#F4F7FF'}
            justifyContent="center"
            alignItems="center">
            <EditGraySVG />
          </Button>
          <Button
            w={38}
            h={38}
            borderRadius={'$full'}
            bg={'#F4F7FF'}
            justifyContent="center"
            alignItems="center">
            <TrashSVG />
          </Button>
        </HStack>
        <Divider my={'$3'} bg={'#eff2f8'} />
        <HStack justifyContent="space-between" alignItems="center">
          <Box>
            <Text
              color={'$black'}
              fontFamily="Poppins"
              fontSize={'$sm'}
              fontWeight={'$normal'}
              textTransform="capitalize">
              {item?.departmentId
                ? truncate(item?.department?.departmentName, {
                    length: 15,
                  })
                : '-'}
            </Text>
            <Text
              color={'#959595'}
              fontFamily="Poppins"
              fontSize={'$xs'}
              fontWeight={'$normal'}
              mt={'$1'}>
              Department
            </Text>
          </Box>
          <Box>
            <Text
              color={'$black'}
              fontFamily="Poppins"
              fontSize={'$sm'}
              fontWeight={'$normal'}
              textTransform="capitalize">
              {item?.companyId
                ? truncate(item?.department?.company?.companyName, {
                    length: 15,
                  })
                : '-'}
            </Text>
            <Text
              color={'#959595'}
              fontFamily="Poppins"
              fontSize={'$xs'}
              fontWeight={'$normal'}
              mt={'$1'}>
              Company
            </Text>
          </Box>
        </HStack>
        <Box mt={'$4'}>
          <Text
            color={'$black'}
            fontFamily="Poppins"
            fontSize={'$sm'}
            fontWeight={'$normal'}
            textTransform="capitalize">
            {item?.coachId
              ? truncate(item?.coach?.firstName, {
                  length: 15,
                })
              : '-'}
          </Text>
          <Text
            color={'#959595'}
            fontFamily="Poppins"
            fontSize={'$xs'}
            fontWeight={'$normal'}
            mt={'$1'}>
            Coach
          </Text>
        </Box>
      </Box>
    );
  };

  return (
    <Box
      bg={'$white'}
      borderRadius={20}
      p={'$4'}
      pb={'$12'}
      m={'$2'}
      softShadow="1">
      {isLoading ? (
        <Spinner color="$amber600" />
      ) : (
        <Box>
          <Input borderColor="#e3e9ff" borderRadius={10}>
            <InputField
              placeholder="Search by leadlyft"
              value={searchTerm}
              onChangeText={setSearchTerm}
            />
            <InputSlot>
              <SearchIcon mr={'$3'} />
            </InputSlot>
          </Input>
          <FlatList
            data={filteredUsers}
            renderItem={({item, index}) => renderItem(item, index)}
            initialNumToRender={10}
            showsVerticalScrollIndicator={false}
          />
        </Box>
      )}
    </Box>
  );
};
