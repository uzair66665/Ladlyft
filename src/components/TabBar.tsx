import React from 'react';
import {
  HStack,
  Pressable,
  Text,
  VStack,
  Divider,
  Box,
} from '@gluestack-ui/themed';
import HomeSVG from '../assets/icons/Home';
import ToolboxSVG from '../assets/icons/Toolbox';
import LogsSVG from '../assets/icons/Logs';
import ActionsSVG from '../assets/icons/Actions';
import HelpSVG from '../assets/icons/Helps';
import HomeOutlineSVG from '../assets/icons/HomeOutline';
import ToolboxFillSVG from '../assets/icons/ToolboxFill';
import LogsFillSVG from '../assets/icons/LogsFill';
import ActionsFillSVG from '../assets/icons/ActionsFill';
import HelpsFillSVG from '../assets/icons/HelpsFill';
import PeopleSVG from '../assets/icons/People';
import PeopleFillSVG from '../assets/icons/PeopleFill';
import BuildingSVG from '../assets/icons/Building';
import BuildingFillSVG from '../assets/icons/BuildingFill';
import QuoteFillSVG from '../assets/icons/QuoteFill';
import QuoteSVG from '../assets/icons/Quote';
import BellSVG from '../assets/icons/Bell';
import BellFillSVG from '../assets/icons/BellFill';
import { PlaybookFill } from '../assets/icons/PlaybookFill';
import { Playbook } from '../assets/icons/Playbook';


export const TabBar = (props: any) => {
  // console.log(JSON.stringify(props));
  const onPress = (route: any, index: number) => {
    const event = props.navigation.emit({
      type: 'tabPress',
      target: route.key,
    });

    if (props.state.index !== index && !event.defaultPrevented) {
      props.navigation.navigate(route.name);
    }
  };

  const getIconName = (route: any, status: boolean, color: string) => {
    let iconName;

    if (route.name === 'Home') {
      iconName = status ? <HomeSVG color={color} /> : <HomeOutlineSVG />;
    } else if (route.name === 'Toolbox') {
      iconName = status ? <ToolboxFillSVG /> : <ToolboxSVG color={color} />;
    } else if (route.name === 'Logs') {
      iconName = status ? <LogsFillSVG /> : <LogsSVG color={color} />;
    } else if (route.name === 'Playbook') {
      iconName = status ? <PlaybookFill /> : <Playbook  />;
    } else if (route.name === 'Tasks') {
      iconName = status ? (
        <ActionsFillSVG />
      ) : (
        <ActionsSVG width={22} height={22} color={color} />
      );
    } else if (route.name === 'Help') {
      iconName = status ? <HelpsFillSVG /> : <HelpSVG color={color} />;
    } else if (route.name === 'Users') {
      iconName = status ? (
        <PeopleFillSVG />
      ) : (
        <PeopleSVG width={22} height={22} color={color} />
      );
    } else if (route.name === 'Company') {
      iconName = status ? (
        <BuildingFillSVG />
      ) : (
        <BuildingSVG color={color} width={22} height={22} />
      );
    } else if (route.name === 'Quotes') {
      iconName = status ? <QuoteFillSVG /> : <QuoteSVG color={color} />;
    } else if (route.name === 'Notifications') {
      iconName = status ? <BellFillSVG /> : <BellSVG color={color} />;
    }

    return iconName;
  };

  return (
    <Box bg={'#F8F9FF'}>
      <HStack
        height={'$24'}
        bg="$white"
        p={'$5'}
        justifyContent="space-between"
        borderTopLeftRadius={25}
        borderTopRightRadius={25}
        position="relative"
        softShadow="4">
        {props.state.routes
          .filter((value: any) => value.name !== 'Profile')
          .map((route: any, index: number) => (
            <Pressable key={index} onPress={() => onPress(route, index)}>
              <VStack alignItems="center" space="sm" flex={1}>
                <Divider
                  bgColor={props.state.index === index ? '#F35B2F' : '#fff'}
                  position="absolute"
                  top={'-$5'}
                  width={'$5'}
                  height={3}
                  borderRadius={60}
                />
                {getIconName(
                  route,
                  props.state.index === index,
                  props.state.index === index ? '#F35B2F' : '#75706E',
                )}
                <Text
                  fontSize={'$xs'}
                  fontFamily="Poppins-Light"
                  fontWeight={'$normal'}
                  color={props.state.index === index ? '#F35B2F' : '#75706E'}>
                  {route.name}
                </Text>
              </VStack>
            </Pressable>
          ))}
      </HStack>
    </Box>
  );
};
