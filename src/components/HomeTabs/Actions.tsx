/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useMemo, useState} from 'react';
import {
  Text,
  Box,
  ScrollView,
  HStack,
  VStack,
  useToast,
  Center,
  CircleIcon,
  Input,
  InputField,
  Button,
  Pressable,
  ButtonIcon,
  Spinner,
} from '@gluestack-ui/themed';


import {useLazyGetClientActionsQuery} from '../../feature/leadLyftApi';
import {styles} from '../../styles/index.style';
import {ToastMessage} from '../ToastMessage';
import {Leadlyft} from '../../assets/icons/Leadlyft';
import {Send} from '../../assets/icons/Send';
import {useHitChatbotMutation} from '../../feature/newUpdatesApi';
import {useGetUserQuery} from '../../feature/authApi';

export const Actions = () => {
  const Toast = useToast();

  const [hitChatbot, {isLoading, isSuccess, isError, error, data}] =
    useHitChatbotMutation<any>();
  const {data: user} = useGetUserQuery<any>();

  //chatbot input
  const [messages, setMessages] = useState<{text: string; type: string}[]>([]);
  const [input, setInput] = useState('');

  const suggestions = [
    'How is my performance in different zones for this month?',
    'How can I improve my WLI?',
    'What are my biggest Blindspot’s I may not be aware of?',
    'What’s the best way to structure my day/week?',
    'Give me a gut punch I won’t like about where I’m at and something I will really like',
  ];

  useEffect(() => {
    if (isSuccess && data) {
      const botMessage = {
        text: data?.response || 'Sorry, no response received.',
        type: 'bot',
      };
      setMessages(prev => [...prev, botMessage]);
    } else if (isError) {
      console.error('Error sending message:', error);

      // Define the error message based on the error status
      const errorMessage = {
        text:
          error?.status === 400
            ? `${error.data?.message} Please upgrade to avail more of our services!`
            : error?.status === 403
            ? `${error.data?.error}`
            : 'Sorry, something went wrong.',
        type: 'bot',
      };

      // Update the messages state with the error message
      setMessages(prev => [...prev, errorMessage]);
    }
  }, [isSuccess, data, isError, error]);

  const handleSend = async () => {
    let userId;
    if (!user) {
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage
            message="Please wait untill user is loaded"
            status="error"
          />
        ),
      });
      return;
    }

    userId = user.user.id;

    if (input.trim()) {
      const userMessage = {text: input, type: 'user'};
      setMessages(prev => [...prev, userMessage]);

      setInput('');

      const payload = {
        user_id: userId,
        user_question: input,
      };

      try {
        await hitChatbot(payload);
      } catch (error) {
        console.error('Error in handleSend:', error);
        const errorMessage = {
          text: 'Failed to send your message.',
          type: 'bot',
        };
        setMessages(prev => [...prev, errorMessage]);
      }
    }
  };

  const handleSuggetionClick = async (text: string) => {
    let userId;
    if (!user) {
      Toast.show({
        placement: 'top',
        render: () => (
          <ToastMessage
            message="Please wait untill user is loaded"
            status="error"
          />
        ),
      });
      return;
    }

    userId = user.user.id;

    const userMessage = {text, type: 'user'};
    setMessages(prev => [...prev, userMessage]);
    const payload = {
      user_id: userId,
      user_question: text,
    };

    try {
      await hitChatbot(payload);
    } catch (error) {
      console.error('Error in handleSend:', error);
      const errorMessage = {
        text: 'Failed to send your message.',
        type: 'bot',
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  return (
    <Box flex={1} bg={'#f8f9ff'} mt="$5">
      <ScrollView contentContainerStyle={styles.flexGrow} showsVerticalScrollIndicator={false}>
        <Box
          flex={1}
          bg={'$white'}
          borderRadius={20}
          borderTopColor="#F35B2F"
          borderTopWidth={2}
          p={'$4'}
          mt={'$3'}>
          <HStack justifyContent="center" space="sm">
            <Leadlyft />
            <Text fontFamily="Poppins" fontWeight="$semibold" color="#F35B2F">
              Leadlyft Insigts
            </Text>
          </HStack>
          {messages.length === 0 && <Text textAlign='center' mt='$3' fontFamily="Poppins" fontWeight="$semibold" color="#F35B2F">
            Welcome to LeadLyft Insights!
            </Text>}
          <Box flex={1} mt="$2">
            <ScrollView
            showsVerticalScrollIndicator={false}
              contentContainerStyle={{flexGrow: 1}}
              mb="$3">
              {messages.length === 0 && (
                <VStack space="sm">
                  {suggestions.map((question, index) => (
                    <Pressable
                    onPress={()=> handleSuggetionClick(question)}
                    $active-opacity={0.8}
                      key={index}
                      bg="white"
                      borderWidth={1}
                      p="$2"
                      borderRadius={5}
                      borderColor="#E3E9FF">
                      <Text fontSize="$xs" fontFamily="Poppins" color="#385FF9" textAlign="center">
                        {question}
                      </Text>
                    </Pressable>
                  ))}
                </VStack>
              )}
              <VStack space="md">
                {messages.map((message, index) => {
                  const type = message.type;
                  return (
                    <Box
                      key={index}
                      bg={type === 'user' ? '#385FF9' : '#F35B2F'}
                      alignSelf={type === 'user' ? 'flex-end' : 'flex-start'}
                      px="$3"
                      py="$2"
                      borderRadius={5}>
                      <Text
                        fontFamily="Poppins"
                        color="$white"
                        fontSize="$sm"
                        textAlign={type === 'user' ? 'right' : 'left'}>
                        {message.text}
                      </Text>
                    </Box>
                  );
                })}
              </VStack>
            </ScrollView>
            <HStack w="$full" space="sm" h={40}>
              <Input flex={1}>
                <InputField
                  onChangeText={text => setInput(text)}
                  fontSize={14}
                  placeholder="Ask me anything..."
                  fontFamily="Poppins"
                  value={input}
                />
              </Input>
              <Button
                onPress={handleSend}
                $active-opacity={0.8}
                w={40}
                h={40}
                bg="#F35B2F"
                borderRadius={5}>
                {isLoading ? (
                  <Spinner color="$white" />
                ) : (
                  <ButtonIcon as={Send} color="$white" />
                )}
              </Button>
            </HStack>
            
          </Box>
        </Box>
        <Text textAlign="center" mt="$2" fontSize={8} fontFamily="Poppins">
              "This is for informational purposes only. You agree and
              acknowledge that the information on this site is not medical,
              legal or financial advice. Please consult your dedicated advisors"
            </Text>
      </ScrollView>
    </Box>
  );
};
