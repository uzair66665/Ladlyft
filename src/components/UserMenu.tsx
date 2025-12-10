import React, {useState, useEffect} from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Octicons from 'react-native-vector-icons/Octicons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import useColors from '../hooks/useColors';
import {styles} from '../styles/index.style';
import {Pressable, HStack, Box} from '@gluestack-ui/themed';
import {useNavigation, useRoute, useIsFocused} from '@react-navigation/native';

export const UserMenu = ({handleBoard}: void) => {
  const {colors} = useColors();
  const navigation = useNavigation<any>();
  const route = useRoute();
  const isFocused = useIsFocused();
  const [activeIcon, setActiveIcon] = useState<string | null>(null);

  useEffect(() => {
    if (route.name === 'CreateNotes') {
      setActiveIcon('edit');
    } else {
      setActiveIcon(null);
    }
  }, [route.name]);

  const handlePress = () => {
    navigation.navigate('CreateNotes');
  };

  return (
    <HStack justifyContent="space-between" width="45%">
      {/* Light Bulb Icon */}
      <Pressable onPress={handleBoard}>
        <Box
          width={30}
          height={30}
          borderWidth={1}
          p={2}
          justifyContent="center"
          alignItems="center"
          borderColor={colors.iconBorder}
          borderRadius={8}>
          <Octicons name="light-bulb" size={14} color={colors.black} />
        </Box>
      </Pressable>

      {/* Edit Icon */}
      <Pressable onPress={() => handlePress('edit')}>
        <Box
          width={30}
          height={30}
          borderWidth={1}
          p={2}
          justifyContent="center"
          alignItems="center"
          borderColor={colors.iconBorder}
          borderRadius={8}>
          <FontAwesome
            name="edit"
            size={14}
            color={
              activeIcon === 'edit' && route.name === 'CreateNotes'
                ? colors.primary
                : colors.black
            }
          />
        </Box>
      </Pressable>

      {/* Chatbubbles Icon */}
      <Pressable>
        <Box
          width={30}
          height={30}
          borderWidth={1}
          p={2}
          justifyContent="center"
          alignItems="center"
          borderColor={colors.iconBorder}
          borderRadius={8}>
          <Ionicons name="chatbubbles-outline" size={14} color={colors.black} />
        </Box>
      </Pressable>

      {/* Bell Badge Outline Icon */}
      <Pressable>
        <Box
          width={30}
          height={30}
          borderWidth={1}
          p={2}
          justifyContent="center"
          alignItems="center"
          borderColor={colors.iconBorder}
          borderRadius={8}>
          <MaterialCommunityIcons
            name="bell-badge-outline"
            size={14}
            color={colors.black}
          />
        </Box>
      </Pressable>
    </HStack>
  );
};
