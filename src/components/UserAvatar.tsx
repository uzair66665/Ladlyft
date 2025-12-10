import React, {useEffect, useState} from 'react';
import {
  Pressable,
  Avatar,
  AvatarImage,
  AvatarFallbackText,
} from '@gluestack-ui/themed';
import {startCase} from 'lodash';
import {useNavigation} from '@react-navigation/native';
import axios from 'axios';

export const UserAvatar = ({data}: any) => {
  const navigation = useNavigation<any>();
  const [image, setImage] = useState(null);

  useEffect(() => {
    async function fetchImage() {
      if (data?.user?.profileImage) {
        const response = await axios.get(data?.user?.profileImage);
        setImage(
          response?.data ? response?.data?.uri : data?.user?.profileImage,
        );
      }
    }
    fetchImage();
  }, [data?.user?.profileImage]);

  return (
    <Pressable onPress={() => navigation.navigate('Profile')}>
      <Avatar bgColor="$white" size="md" borderColor="#E3E9FF" borderWidth={1}>
        {image ? (
          <AvatarImage
            source={{
              uri: image,
            }}
            alt={'profile'}
          />
        ) : (
          <AvatarFallbackText color="$black">
            {data
              ? `${startCase(data?.user?.firstName)} ${startCase(
                  data?.user?.lastName,
                )}`
              : 'U'}
          </AvatarFallbackText>
        )}
      </Avatar>
    </Pressable>
  );
};
