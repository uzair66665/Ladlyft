import { Box, HStack, Text, VStack } from "@gluestack-ui/themed"
import { getIcon, getScoreColor } from "../../utils"


type StateData = {
    category: string,
    dangerCount: string,
    warningCount: string,
    goodCount: string
}

type StatesProps = {
    key: number,
    stats: StateData
} 

export const CategoryCard = ({ stats }: StatesProps) =>{
    return(
        <Box
    bg={'$white'}
    width={'48%'}
    p="$3"
    borderRadius={20}
    borderWidth={1}
    borderColor="#E8EBF5"
    marginBottom={10}>
    <VStack gap="$2">
      <HStack alignItems="center" gap="$3">
        <Box
          bg="#F8F9FF"
          borderRadius={12}
          justifyContent="center"
          alignItems="center"
          w={40}
          h={40}>
          {getIcon(stats.category)}
        </Box>

        <Text
          flex={1}
          fontFamily="Poppins"
          color="#363636"
          textTransform="capitalize"
          fontSize="$sm">
          {stats.category}
        </Text>
      </HStack>
      <HStack flexWrap="wrap" space="sm">
        <Box
          borderWidth={2}
          borderColor={getScoreColor('dangerCount').bg}
          borderRadius={20}
          w={34}
          h={34}
          justifyContent="center"
          alignItems="center">
          <Text color={getScoreColor('dangerCount').color} fontFamily="Poppins">
            {stats.dangerCount}
          </Text>
        </Box>
        <Box
          borderWidth={2}
          borderColor={getScoreColor('warningCount').bg}
          borderRadius={20}
          w={34}
          h={34}
          justifyContent="center"
          alignItems="center">
          <Text
            color={getScoreColor('warningCount').color}
            fontFamily="Poppins">
            {stats.warningCount}
          </Text>
        </Box>
        <Box
          borderWidth={2}
          borderColor={getScoreColor('goodCount').bg}
          borderRadius={20}
          w={34}
          h={34}
          justifyContent="center"
          alignItems="center">
          <Text color={getScoreColor('goodCount').color} fontFamily="Poppins">
            {stats.goodCount}
          </Text>
        </Box>
      </HStack>
    </VStack>
  </Box>
    )
}