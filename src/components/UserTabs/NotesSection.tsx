import React, {useState} from 'react';
import {
  Box,
  Text,
  HStack,
  Icon,
  Badge,
  Pressable,
  Spinner,
} from '@gluestack-ui/themed';
import RNFS from 'react-native-fs';
import AudioPlayer from '../AudioPlayer';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {hp, wp} from '../../utils/responsiveness';
import useColors from '../../hooks/useColors';
import useFontSizes from '../../hooks/useFontSizes';
import {apiKey} from '../../../env';
import {Buffer} from 'buffer';
import {lightenColor} from '../../utils/common';
import Feather from 'react-native-vector-icons/Feather';
const NotesSection = ({
  title,
  time,
  id,
  selectedTags,
  voiceNote,
  activeTrackId,
  setActiveTrackId,
  borderColor,
  borderWidth,
  categories,
}) => {
  const {colors} = useColors();
  const {fontSizes} = useFontSizes();
  const [transcription, setTranscription] = useState(null);
  const [loading, setLoading] = useState(false);

  const downloadAudioFile = async audioUrl => {
    try {
      const localPath = `${RNFS.DocumentDirectoryPath}/audio.mp3`;
      console.log('📥 Downloading audio to:', localPath);

      const response = await RNFS.downloadFile({
        fromUrl: audioUrl,
        toFile: localPath,
      }).promise;

      console.log('✅ Audio downloaded successfully:', localPath);

      // ✅ Check if file exists
      const fileExists = await RNFS.exists(localPath);
      if (!fileExists) {
        console.error('❌ File does not exist after download.');
        return null;
      }

      return localPath;
    } catch (error) {
      console.error('❌ Error downloading audio:', error);
      return null;
    }
  };

  const uploadAudioFile = async localPath => {
    try {
      console.log('📤 Uploading audio file from:', localPath);

      const audioData = await RNFS.readFile(localPath, 'base64'); // ✅ Read file as base64
      const binaryData = Buffer.from(audioData, 'base64'); // ✅ Convert base64 to binary

      console.log('📡 Binary data prepared. Uploading...');

      const response = await fetch('https://api.assemblyai.com/v2/upload', {
        method: 'POST',
        headers: {
          Authorization: apiKey,
          'Content-Type': 'application/octet-stream', // ✅ Ensure correct MIME type
        },
        body: binaryData, // ✅ Send binary data directly
      });

      const data = await response.json();
      console.log('✅ File uploaded:', data);

      return data.upload_url || null;
    } catch (error) {
      console.error('❌ Error uploading file:', error);
      return null;
    }
  };

  const requestTranscription = async uploadedUrl => {
    try {
      const response = await fetch('https://api.assemblyai.com/v2/transcript', {
        method: 'POST',
        headers: {
          Authorization: apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({audio_url: uploadedUrl}),
      });

      const data = await response.json();
      console.log('🎯 Transcription requested:', data);

      if (data.id) {
        return data.id;
      } else {
        console.error('❌ Failed to get transcript ID:', data);
        return null;
      }
    } catch (error) {
      console.error('❌ Error requesting transcription:', error);
      return null;
    }
  };

  const checkTranscriptionStatus = async transcriptionId => {
    let attempts = 0;
    let result = null;

    while (!result && attempts < 10) {
      // Retry 10 times
      await new Promise(resolve => setTimeout(resolve, 5000));
      attempts++;

      console.log(`🔄 Checking transcription status (Attempt ${attempts})...`);

      const response = await fetch(
        `https://api.assemblyai.com/v2/transcript/${transcriptionId}`,
        {
          headers: {Authorization: apiKey},
        },
      );

      const data = await response.json();
      console.log('📝 Transcription Data:', data);

      if (data.status === 'completed') {
        result = data.text;
      } else if (data.status === 'failed') {
        console.error('❌ Transcription failed.');
        return 'Transcription failed.';
      } else {
        console.log(`⏳ Status: ${data.status}, Retrying...`);
      }
    }

    return result || 'Transcription not completed.';
  };
  const handleTranscription = async () => {
    if (!voiceNote) {
      console.error('❌ No voice note URL found');
      return;
    }

    setLoading(true);
    console.log('🚀 Transcription started for:', voiceNote);

    try {
      // ✅ Step 1: Download Audio
      const localPath = await downloadAudioFile(voiceNote);
      if (!localPath) throw new Error('❌ Failed to download audio');

      // ✅ Step 2: Upload Audio to AssemblyAI
      const uploadUrl = await uploadAudioFile(localPath);
      if (!uploadUrl) throw new Error('❌ Failed to upload audio');

      // ✅ Step 3: Request Transcription
      const response = await fetch('https://api.assemblyai.com/v2/transcript', {
        method: 'POST',
        headers: {
          Authorization: apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({audio_url: uploadUrl}),
      });

      const data = await response.json();
      console.log('🎯 Transcription requested:', data);

      if (!data.id) {
        throw new Error(
          `❌ Failed to get transcript ID: ${JSON.stringify(data)}`,
        );
      }

      // ✅ Step 4: Poll for Transcription Result
      let result = null;
      let attempts = 0;

      while (!result && attempts < 10) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        attempts++;

        console.log(
          `🔄 Checking transcription status (Attempt ${attempts})...`,
        );

        const transcriptRes = await fetch(
          `https://api.assemblyai.com/v2/transcript/${data.id}`,
          {
            headers: {Authorization: apiKey},
          },
        );

        const transcriptData = await transcriptRes.json();
        console.log('📝 Transcription Data:', transcriptData);

        if (transcriptData.status === 'completed') {
          result = transcriptData.text;
        } else if (transcriptData.status === 'failed') {
          throw new Error('❌ Transcription failed.');
        }
      }

      if (!result) {
        throw new Error(
          '❌ Transcription not completed after multiple attempts.',
        );
      }

      setTranscription(result);
      console.log('✅ Transcription successful:', result);
    } catch (error) {
      console.error('⚠️ Error transcribing audio:', error);
      setTranscription('Failed to transcribe audio.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      borderWidth={borderWidth}
      mt={hp(2)}
      p={wp(4)}
      borderColor={borderColor}
      borderRadius={wp(2)}>
      <HStack alignItems="center" mb={hp(2)} space={wp(2)}>
        {voiceNote ? (
          <Feather name="mic" size={20} color={colors.black} />
        ) : (
          <Icon
            as={Ionicons}
            name="chatbox-outline"
            size={25}
            color={colors.dimBlack}
          />
        )}
        <Text
          fontFamily="Poppins"
          width={wp(70)}
          color={colors.dimBlack}
          fontSize={fontSizes.FONT_SIZE_14}
          ml={8}>
          {title}
        </Text>
      </HStack>

      {voiceNote && (
        <>
          <AudioPlayer
            audioUrl={voiceNote}
            noteId={id}
            activeTrackId={activeTrackId}
            setActiveTrackId={setActiveTrackId}
          />

          {/* ✅ Transcription Button */}
          <Pressable
            onPress={() => handleTranscription(voiceNote)}
            mt={hp(1)}
            bg={colors.primary}
            px={wp(4)}
            py={hp(1)}
            borderRadius={wp(2)}
            alignItems="center"
            justifyContent="center">
            {loading ? (
              <Spinner color="white" />
            ) : (
              <Text color="white" fontWeight="bold">
                Transcription
              </Text>
            )}
          </Pressable>
        </>
      )}

      {/* ✅ Transcribed Text Display */}
      {transcription && (
        <Text
          fontFamily="Poppins"
          mt={hp(1)}
          fontSize={fontSizes.FONT_SIZE_14}
          color={colors.dimBlack}>
          {transcription}
        </Text>
      )}

      <HStack alignSelf="flex-end" mt={hp(1)} space={wp(2)} alignItems="center">
        <Icon
          as={AntDesign}
          name="clockcircleo"
          size={18}
          color={colors.dimBlack}
        />
        <Text
          fontFamily="Poppins-light"
          color={colors.dimBlack}
          bottom={1}
          ml={8}
          fontSize={fontSizes.FONT_SIZE_12}>
          {time}
        </Text>
      </HStack>

      <HStack mt={hp(3)} flexWrap="wrap">
        {selectedTags.map((tag, index) => {
          return (
            <Badge
              key={index}
              bgColor={lightenColor(
                categories?.find(
                  category =>
                    category?.leadLyftCatName === tag?.title?.replace('#', ''),
                )?.color,
                80,
              )}
              borderRadius={wp(2)}
              px={wp(1.5)}
              py={wp(1)}
              marginVertical={hp(0.6)}
              alignSelf="center"
              style={{
                marginRight: index !== selectedTags.length - 1 ? wp(2) : 0,
              }}>
              <Text
                color="black"
                fontFamily="Poppins"
                fontSize={fontSizes.FONT_SIZE_12}>
                {tag.title}
              </Text>
            </Badge>
          );
        })}
      </HStack>
    </Box>
  );
};

export default NotesSection;
