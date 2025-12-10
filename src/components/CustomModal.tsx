import React from 'react';
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Icon,
  CloseIcon,
} from '@gluestack-ui/themed';

type CustomModal = {
  isOpen: boolean;
  onClose: any;
  isFooter?: boolean;
  footerComponent?: any;
  children: any;
};

export const CustomModal = ({
  isOpen,
  onClose,
  isFooter,
  footerComponent,
  children,
}: CustomModal) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalBackdrop zIndex={-10} />
      {isOpen && (
        <ModalHeader position="relative">
          <ModalCloseButton
            zIndex={1000}
            position="absolute"
            top={'$3'}
            right={-170}
            bg={'$white'}
            borderRadius={'$full'}
            borderWidth={2}
            borderColor="#a6a6a6">
            <Icon as={CloseIcon} color="#f25a2e" />
          </ModalCloseButton>
        </ModalHeader>
      )}
      <ModalContent
        zIndex={-1}
        borderRadius={20}
        py={'$5'}
        px={'$2'}
        bg={'$white'}
        w={'88%'}
        maxHeight={600}>
        <ModalBody mt={'$3'}>{children}</ModalBody>
        {isFooter && <ModalFooter>{footerComponent}</ModalFooter>}
      </ModalContent>
    </Modal>
  );
};
