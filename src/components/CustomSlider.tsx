/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useRef} from 'react';
import {Box, HStack, Text, Pressable} from '@gluestack-ui/themed';
import {StyleSheet, Dimensions} from 'react-native';
import Slider from '@react-native-community/slider';

const CustomSliderWithMarks = ({score, sliderValue, setSliderValue}: any) => {
  const marks = [
    {value: 0, label: '0'},
    {value: 1, label: '1'},
    {value: 2, label: '2'},
    {value: 3, label: '3'},
    {value: 4, label: '4'},
    {value: 5, label: '5'},
    {value: 6, label: '6'},
    {value: 7, label: '7'},
    {value: 8, label: '8'},
    {value: 9, label: '9'},
    {value: 10, label: '10'},
  ];

  const sliderWidth = Dimensions.get('screen').width - 100;
  const trackColor = useRef(''); // UseRef to avoid re-renders
  const maxTrackColor = useRef(''); // UseRef to avoid re-renders

  // Function to change minimum track color based on slider value
  const updateTrackColor = (value: number) => {
    if (value <= 3) {
      trackColor.current = '#f25b2e'; // Red for 0-3
    } else if (value <= 7) {
      trackColor.current = '#f69709'; // Orange for 4-7
    } else {
      trackColor.current = '#4fce2f'; // Green for 8-10
    }
  };

  const updateMaxTrackColor = (value: number) => {
    if (value <= 3) {
      maxTrackColor.current = '#fdc1b3'; // Red for 0-3
    } else if (value <= 7) {
      maxTrackColor.current = '#fcd7af'; // Orange for 4-7
    } else {
      maxTrackColor.current = '#c1edb6'; // Green for 8-10
    }
  };

  useEffect(() => {
    updateTrackColor(score); // Set initial color based on score
    updateMaxTrackColor(score);
  }, []);

  const snapToMark = (value: number) => {
    const nearestMark = marks.reduce((prev, curr) =>
      Math.abs(curr.value - value) < Math.abs(prev.value - value) ? curr : prev,
    );
    setSliderValue(nearestMark.value);
    updateTrackColor(nearestMark.value);
  };

  return (
    <Box p={'$10'} py={'$2'} alignItems="center">
      {/* Slider */}
      <Slider
        style={[styles.slider, {width: sliderWidth}]}
        minimumValue={0}
        maximumValue={10}
        value={sliderValue}
        minimumTrackTintColor={trackColor.current} // UseRef value
        maximumTrackTintColor={maxTrackColor.current}
        onValueChange={value => {
          updateTrackColor(value); // Update color dynamically
          updateMaxTrackColor(value); // Update color dynamically
        }}
        onSlidingComplete={value => {
          snapToMark(value); // Set value only when the user finishes sliding
        }}
      />

      {/* Marks and Labels */}
      <HStack
        position="relative"
        justifyContent="space-between"
        alignItems="center"
        width={sliderWidth}>
        {marks.map(mark => (
          <Pressable
            key={mark.value}
            onPress={() => {
              setSliderValue(mark.value); // Move slider when a mark is clicked
              updateTrackColor(mark.value);
              updateMaxTrackColor(mark.value);
            }}>
            <Box alignItems="center">
              {/* Mark line */}
              <Box w={1} h={10} bg={'$black'} />
              {/* Label */}
              <Text fontSize={'$sm'}>{mark.label}</Text>
            </Box>
          </Pressable>
        ))}
      </HStack>
    </Box>
  );
};

const styles = StyleSheet.create({
  slider: {
    height: 100,
  },
});

export default CustomSliderWithMarks;
