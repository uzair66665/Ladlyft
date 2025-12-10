import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
import Slider from '@react-native-community/slider';
import TrackPlayer, {Event, State} from 'react-native-track-player';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import {Box, HStack, Icon, Pressable, Text} from '@gluestack-ui/themed';
import Sound from 'react-native-sound';

const AudioPlayer = ({audioUrl, noteId, activeTrackId, setActiveTrackId}) => {
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const isPlaying = activeTrackId === noteId;

  useEffect(() => {
    const setupPlayer = async () => {
      await TrackPlayer.setupPlayer();
      await TrackPlayer.reset();
      await TrackPlayer.add({
        id: `track_${noteId}`,
        url: audioUrl,
        title: 'Audio Note',
        artist: 'Recorded',
      });

      // const trackDuration = await TrackPlayer.getDuration();
      // setDuration(trackDuration || 0);
    };

    setupPlayer();

    return () => {
      TrackPlayer.stop();
      TrackPlayer.reset();
    };
  }, [audioUrl, noteId]);

  const getAudioDuration = () => {
    const sound = new Sound(audioUrl, null, error => {
      if (error) {
        console.error('Error loading sound:', error);
        return;
      }
      const audioDuration = sound.getDuration();
      setDuration(audioDuration);
      console.log('Duration:', sound.getDuration(), 'seconds');
    });
  };

  // ✅ Update progress every 500ms
  useEffect(() => {
    const interval = setInterval(async () => {
      if (activeTrackId === noteId) {
        const currentPosition = await TrackPlayer.getPosition();
        const trackDuration = await TrackPlayer.getDuration();
        setPosition(currentPosition);
        // setDuration(trackDuration);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [activeTrackId, noteId]);

  // ✅ Reset button to play when track ends
  useEffect(() => {
    getAudioDuration();
    const listener = TrackPlayer.addEventListener(
      Event.PlaybackState,
      async event => {
        const currentState = await TrackPlayer.getState();
        if (currentState === State.Ended) {
          setActiveTrackId(null); // Reset play button
          setPosition(0); // Reset slider
        }
      },
    );

    return () => {
      listener.remove(); // ✅ Correct way to remove event listener
    };
  }, []);

  const togglePlayback = async () => {
    const currentState = await TrackPlayer.getState();

    if (activeTrackId && activeTrackId !== noteId) {
      await TrackPlayer.stop();
      await TrackPlayer.reset();
      setActiveTrackId(null);
    }

    if (currentState === State.Playing && activeTrackId === noteId) {
      await TrackPlayer.pause();
      setActiveTrackId(null);
    } else {
      await TrackPlayer.reset();
      await TrackPlayer.add({
        id: `track_${noteId}`,
        url: audioUrl,
        title: 'Audio Note',
        artist: 'Recorded',
      });
      await TrackPlayer.play();
      setActiveTrackId(noteId);
    }
  };

  const formatTime = seconds => {
    if (!seconds || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <Box
      bg="$coolGray100"
      p="$2"
      marginVertical={2}
      borderRadius={10}
      borderWidth="$1"
      borderColor="$coolGray300">
      <HStack alignItems="center" space="md">
        <Pressable hitSlop={20} onPress={togglePlayback}>
          {isPlaying ? (
            <Icon as={AntDesign} name="pause" size="lg" color="$black" />
          ) : (
            <Icon as={Entypo} name="controller-play" size="lg" color="$black" />
          )}
        </Pressable>

        <Text color="$black" fontSize="$sm" width={80} textAlign="center">
          {formatTime(position)} / {formatTime(duration)}
        </Text>

        <Slider
          style={{flex: 1}}
          value={isPlaying ? position : 0}
          minimumValue={0}
          maximumValue={duration}
          onSlidingComplete={value => TrackPlayer.seekTo(value)}
          minimumTrackTintColor="#1f2937"
          maximumTrackTintColor="#d1d5db"
          thumbTintColor="#1f2937"
        />
      </HStack>
    </Box>
  );
};

export default AudioPlayer;
