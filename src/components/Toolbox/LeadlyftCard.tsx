import React from 'react';
import {Box, HStack, Text, VStack, Pressable, Tooltip, TooltipContent, TooltipText, Button, ButtonIcon, FavouriteIcon, Icon} from '@gluestack-ui/themed';
import CalendarSVG from '../../assets/icons/Calendar';
import { getScoreColor } from '../../utils';

export const LeadlyftCard = ({data, toggleFavourite}: any) => {

  return (
    <VStack>
      {Object.keys(data).map(category => (
        <VStack key={category} mb="$5">
          {data[category].map((item: any) => {
            const score = item?.score;
            const title =
              score >= 8 && score <= 10
                ? 'goodCount'
                : score >= 4 && score <= 7
                ? 'warningCount'
                : score >= 0 && score <= 3
                ? 'dangerCount'
                : 'dangerCount';
            return (
              <Box key={item.id} bg="$white" p="$3" borderRadius={12} mb="$3">
                <VStack gap="$3">
                  <HStack justifyContent="space-between" alignItems="center">
                    <Text
                      fontSize="$lg"
                      fontFamily="Poppins"
                      fontWeight={'$bold'}
                      color={'$black'}
                      textTransform="capitalize">
                      {category || 'N/A'}
                    </Text>
                      <Button
                     $active-opacity={0.5}
                     bg="#F8F9FF"
                     borderRadius={12}
                     justifyContent="center"
                     alignItems="center"
                     onPress={() => toggleFavourite(item.id, item.favourite)}
                     w={40}
                     h={40}>
                     <Icon as={FavouriteIcon} color="#F35B2F" fill={item.favourite ? '#F35B2F' : '$white'} />
                   </Button>
                  </HStack>
                  <VStack gap="$3">
                  <HStack gap="$3" alignItems="center">
                      <Text color="#545454" fontFamily="Poppins">
                        Due Date
                      </Text>
                      <Box
                        bg="#F7F8FF"
                        borderRadius={7}
                        borderWidth={1}
                        px="$2"
                        py="$1"
                        borderColor="#E8ECFF"
                        >
                        <Text
                          color="#545454"
                          fontFamily="Poppins"
                          fontSize="$sm"
                          fontWeight={400}>
                          {item.createdAt || 'N/A'} 
                        </Text>
                      </Box>
                    </HStack>
                    <HStack gap="$3" alignItems="center">
                      <Text color="#545454" fontFamily="Poppins">
                        Score Given
                      </Text>
                      <Box
                        bg={getScoreColor(title).color}
                        borderRadius={7}
                        px="$2"
                        py="$1">
                        <Text
                          color="$white"
                          fontFamily="Poppins"
                          fontSize="$sm"
                          fontWeight={500}>
                          {item.score || 'N/A'} / 10
                        </Text>
                      </Box>
                    </HStack>
                    <HStack gap="$3" alignItems="center">
                      <Text color="#545454" fontFamily="Poppins">
                        Tag
                      </Text>
                      <Box
                        bg="#F7F8FF"
                        borderRadius={7}
                        borderWidth={1}
                        px="$2"
                        py="$1"
                        borderColor="#E8ECFF">
                        <Text
                          color="#545454"
                          fontFamily="Poppins"
                          fontSize="$sm"
                          fontWeight={500}>
                          {item.tag || 'N/A'}
                        </Text>
                      </Box>
                    </HStack>
                    <Text color="#545454" fontFamily="Poppins">
                      {item.reason || 'No reason provided'}
                    </Text>
                  </VStack>
                </VStack>
              </Box>
            );
          })}
        </VStack>
      ))}
    </VStack>
  );
};
