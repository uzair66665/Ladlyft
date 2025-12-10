import React, {useState} from 'react';
import {
  Box,
  Text,
  Input,
  InputSlot,
  InputField,
  SearchIcon,
  HStack,
  Spinner,
  FlatList,
} from '@gluestack-ui/themed';
import {startCase} from 'lodash';

export const Corporate = ({data, isLoading}: any) => {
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
        <HStack justifyContent="space-between" alignItems="center">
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
        </HStack>
      </Box>
    );
  };

  return (
    <Box
      bg={'$white'}
      borderRadius={20}
      p={'$4'}
      m={'$2'}
      pb={'$12'}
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
