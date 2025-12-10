import { Box, Button, ButtonText, HStack, Text } from "@gluestack-ui/themed";
import { CustomButton } from "../../CustomButton";
import React from "react";

type DeleteModalPrps={
    actionName: string;
    onPressDelete: () => void;
    isDeleting: boolean;
    onCancel: () => void;
}

export const DeleteModalBody: React.FC<DeleteModalPrps> = ({actionName, onPressDelete, isDeleting, onCancel}) => {
  return (
    <Box flex={1}>
      <Text fontFamily="Poppins-Bold" fontWeight={'$bold'} color="#363636">
        Confirm Delete
      </Text>
      <Text
        mt={'$4'}
        fontFamily="Poppins"
        fontWeight={'$normal'}
        color="#363636">
        Do you really want to delete {actionName}?
      </Text>
      <HStack justifyContent="space-between" alignItems="center" mt={'$4'}>
        <Button
          onPress={onCancel}
          variant="outline"
          borderColor="#F35B2F"
          borderRadius={'$full'}>
          <ButtonText
            color="#F35B2F"
            fontFamily="Poppins-Light"
            fontWeight={400}>
            Cancel
          </ButtonText>
        </Button>
        <CustomButton
          handleSubmit={onPressDelete}
          isLoading={isDeleting}
          title={'Confirm'}
        />
      </HStack>
    </Box>
  );
};
