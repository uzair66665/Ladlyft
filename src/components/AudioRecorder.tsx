import React, {useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  PermissionsAndroid,
  Platform,
  Pressable,
} from 'react-native';
import {Buffer} from 'buffer';

import {
  useCreateQuickNoteMutation,
  useGetAllQuickNotesQuery,
} from '../feature/quickNotesApi';
import axios from 'axios';
import Slider from '@react-native-community/slider';
import LinearGradient from 'react-native-linear-gradient';
import {wp, hp} from '../utils/responsiveness';
import useColors from '../hooks/useColors';
import RNFS from 'react-native-fs';
import AudioRecorderPlayer, {
  AudioSet,
  AudioEncoderAndroidType,
  AudioSourceAndroidType,
  AVEncodingOption,
  AVEncoderAudioQualityIOSType,
} from 'react-native-audio-recorder-player';
import {
  Box,
  Text,
  Image,
  HStack,
  useToast,
  Spinner,
} from '@gluestack-ui/themed';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {baseUrl} from '../../env';
const audioRecorderPlayer = new AudioRecorderPlayer();
const {colors} = useColors();

const AudioRecorder = ({getAllQuickNotes, selectedTags, noteText}) => {
  useEffect(() => {
    console.log('Updated noteText:', noteText); // Ensure karo ke update ho raha hai
  }, [noteText]);
  const [loading, setLoading] = useState(false);

  const Toast = useToast();
  const [isRecording, setIsRecording] = useState(false);
  const [isShowStart, setIsShowStart] = useState(true);
  const [isShowPlayer, setIsShowPlayer] = useState(false);
  const [recordTime, setRecordTime] = useState('00:00');
  const [audioPath, setAudioPath] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playTime, setPlayTime] = useState(0);
  const [duration, setDuration] = useState(0); // Changed initial state to 0
  const [createQuickNote, {isLoading: isCreating, error: createError}] =
    useCreateQuickNoteMutation();

  const {
    data: notesData,
    error: fetchError,
    isLoading: isFetching,
    refetch,
  } = useGetAllQuickNotesQuery();
  const getTokenFromLocalStorage = async () => {
    const token = await AsyncStorage.getItem('accessToken');
    return token;
  };

  const getPresignedUrl = async fileName => {
    try {
      const response = await axios.get(
        `${baseUrl}quicknotes/generate-presigned-url/${fileName}?fileType=audio/mpeg`,
      );

      console.log('Presigned URL Response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching pre-signed URL:', error);
      return null;
    }
  };

  const uploadAudio = async (filePath, presignedUrl) => {
    try {
      setLoading(true);

      // Read file as base64
      const fileData = await RNFS.readFile(filePath, 'base64');

      // Convert base64 to binary buffer (Correct way for React Native)
      const binaryData = Buffer.from(fileData, 'base64');

      const response = await axios.put(presignedUrl.url, binaryData, {
        headers: {
          'Content-Type': 'audio/mpeg', // Ensure correct file type
          'x-amz-acl': 'public-read', // Make file public
        },
      });

      console.log('✅ Upload Response:', response);
      return presignedUrl.path; // Return the correct file path for access
    } catch (error) {
      console.error('❌ Error uploading audio:', error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    try {
      if (!audioPath) {
        console.log('No audio file available');
        return;
      }

      const fileName = `audio_${Date.now()}`;
      const presignedUrl = await getPresignedUrl(fileName);

      if (!presignedUrl) {
        Toast.show({title: 'Failed to get upload URL', status: 'error'});
        return;
      }

      const uploadedFileUrl = await uploadAudio(audioPath, presignedUrl);
      if (!uploadedFileUrl) {
        Toast.show({title: 'Upload failed', status: 'error'});
        return;
      }

      // ✅ Ensure URL is working
      console.log('Final Uploaded URL:', uploadedFileUrl);

      // ✅ Save Note in Database
      await createQuickNote({
        description: noteText,
        voiceNote: presignedUrl.path, // ✅ Use path instead of upload URL

        category: Array.isArray(selectedTags)
          ? selectedTags.join(', ')
          : selectedTags,
      }).unwrap();

      Toast.show({
        title: 'Note added successfully!',
        duration: 3000,
        status: 'success',
      });

      setIsShowPlayer(false);
      refetch();
    } catch (err) {
      console.error('Failed to create note:', err);
      Toast.show({
        title: 'Failed to add note',
        duration: 3000,
        status: 'error',
      });
    }
  };

  useEffect(() => {
    return () => {
      // Always stop player and recorder on unmount
      audioRecorderPlayer.stopPlayer();
      audioRecorderPlayer.removePlayBackListener();
      audioRecorderPlayer.stopRecorder();
      audioRecorderPlayer.removeRecordBackListener();
    };
  }, []);

  const onStartRecord = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) return;
    }

    try {
      if (isPlaying) {
        await audioRecorderPlayer.stopPlayer();
        setIsPlaying(false);
      }

      setIsRecording(true);
      setIsShowStart(false);
      // const path = `${RNFS.CachesDirectoryPath}/audio_${Date.now()}`;
      const currentDate = Date.now().toString();
      const name = `${currentDate}.m4a`;
      const audioSet: AudioSet = {
        AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
        AudioSourceAndroid: AudioSourceAndroidType.MIC,
        AVEncoderAudioQualityKeyIOS: AVEncoderAudioQualityIOSType.high,
        AVNumberOfChannelsKeyIOS: 2,
        AVFormatIDKeyIOS: AVEncodingOption.aac,
      };
      const path =
        Platform.OS === 'android'
          ? `${RNFS.CachesDirectoryPath}/audio_${Date.now()}`
          : `file://${RNFS.DocumentDirectoryPath}/${name}`;
      console.log('---1');

      const result = await audioRecorderPlayer.startRecorder(path, audioSet);
      audioRecorderPlayer.addRecordBackListener(e => {
        setRecordTime(
          audioRecorderPlayer
            .mmssss(Math.floor(e.currentPosition))
            .substring(0, 5),
        );
      });
      console.log('---2', result);
      setAudioPath(path);
    } catch (error) {
      console.log('Error starting recording:', error);
    }
  };

  const onStopRecord = async () => {
    try {
      const result = await audioRecorderPlayer.stopRecorder();
      audioRecorderPlayer.removeRecordBackListener();
      setIsRecording(false);
      setAudioPath(result);
      setPlayTime(0);
      setDuration(0);
      setIsShowPlayer(true);
    } catch (error) {
      console.log('Error stopping recording:', error);
    }
  };

  const handlePlayPause = async () => {
    if (isPlaying) {
      await audioRecorderPlayer.pausePlayer();
      setIsPlaying(false);
    } else {
      if (!audioPath) {
        console.log('No recorded file available');
        return;
      }

      const playResult = await audioRecorderPlayer.startPlayer(audioPath);
      console.log('Playing Audio:', playResult);

      audioRecorderPlayer.addPlayBackListener(e => {
        setPlayTime(e.currentPosition);
        setDuration(e.duration);

        // ✅ Jab audio end ho, Play button wapas aa jaye
        if (e.currentPosition >= e.duration - 500) {
          // Buffer to ensure accurate stopping
          audioRecorderPlayer.stopPlayer();
          audioRecorderPlayer.removePlayBackListener();
          setIsPlaying(false);
          setPlayTime(0); // ✅ Reset slider to start
        }
      });

      setIsPlaying(true);
    }
  };

  const onSliderChange = async value => {
    await audioRecorderPlayer.seekToPlayer(value);
    setPlayTime(value);
  };

  const formatTime = seconds => {
    if (!seconds || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <Box alignItems="center" justifyContent="center" p={4}>
      <HStack space="md">
        {isShowStart && (
          <Pressable $active-opacity={0.8} onPress={onStartRecord}>
            <LinearGradient
              colors={['#F58222', '#EF4136']}
              style={{
                width: wp(25),
                height: hp(4),
                borderRadius: wp(4),
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Entypo name="controller-play" color={colors.white} size={16} />
              <Text
                color={colors.white}
                fontSize="$xs"
                fontWeight="bold"
                ml={wp(1)}>
                Start
              </Text>
            </LinearGradient>
          </Pressable>
        )}

        {isRecording && (
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <View
              style={{
                marginRight: wp(2),
                borderWidth: 1,
                width: wp(40),
                height: hp(7),
                borderRadius: wp(5),
                justifyContent: 'center',
                alignItems: 'center',
                borderColor: '#F35B2F',
              }}>
              <Image
                source={require('../assets/wave.gif')}
                style={{width: wp(40)}}
              />
            </View>
            <TouchableOpacity
              onPress={onStopRecord}
              style={{
                padding: 10,
                borderRadius: 10,
                backgroundColor: '#FF6347',
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <AntDesign name="pause" color={colors.white} size={20} />
              <Text
                style={{color: 'white', fontWeight: 'bold', marginLeft: wp(2)}}>
                Stop
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </HStack>

      {isRecording && (
        <Text style={{marginTop: 10, color: '#FF4500', fontSize: 16}}>
          Recording: {recordTime}
        </Text>
      )}

      {isShowPlayer && (
        <Box alignItems="center" mt={10}>
          <HStack
            alignItems="center"
            borderWidth={1}
            marginVertical={hp(2)}
            padding={wp(1)}
            borderRadius={wp(5)}
            borderColor="grey"
            backgroundColor="#F1F3F4">
            <Pressable onPress={handlePlayPause} $active-opacity={0.8}>
              {isPlaying ? (
                <AntDesign name="pause" size={30} color="black" />
              ) : (
                <Entypo name="controller-play" size={30} color="black" />
              )}
            </Pressable>
            <Text mt={2} fontSize={14} color={colors.black}>
              {formatTime(playTime / 1000)} / {formatTime(duration / 1000)}
            </Text>
            <Slider
              style={{width: 200, height: 40, marginHorizontal: 10}}
              value={playTime}
              minimumValue={0}
              maximumValue={duration}
              onSlidingComplete={onSliderChange}
              minimumTrackTintColor="#1f2937"
              maximumTrackTintColor="#d1d5db"
              thumbTintColor="#1f2937"
            />
          </HStack>

          <HStack>
            <TouchableOpacity
              onPress={() => {
                setIsShowStart(true);
                setIsShowPlayer(false);
              }}
              style={{
                padding: 10,
                borderRadius: 10,
                backgroundColor: '#f1f3f4',
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 1,
                marginRight: wp(8),
                justifyContent: 'center',
              }}>
              <Text style={{color: 'black', Weight: 'bold', marginLeft: wp(2)}}>
                Discard
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSubmit}
              style={{
                padding: 10,
                borderRadius: 10,
                backgroundColor: '#FF6347',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              {loading ? (
                <Spinner color="white" />
              ) : (
                <Text
                  style={{
                    color: 'white',
                    fontWeight: 'bold',
                    marginLeft: wp(2),
                  }}>
                  Submit
                </Text>
              )}
            </TouchableOpacity>
          </HStack>
        </Box>
      )}
    </Box>
  );
};

export default AudioRecorder;
