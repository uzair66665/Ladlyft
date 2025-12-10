import React, {useState, useEffect} from 'react';
import {
  Box,
  View,
  Text,
  HStack,
  Heading,
  VStack,
  useToast,
  Pressable,
  FlatList,
  ScrollView,
  TextareaInput,
  Textarea,
  Spinner,
  Button,
} from '@gluestack-ui/themed';
import {v4 as uuidv4} from 'uuid';
import useFontSizes from '../../hooks/useFontSizes';
import LinearGradient from 'react-native-linear-gradient';
import {
  useCreateQuickNoteMutation,
  useGetAllQuickNotesQuery,
} from '../../feature/quickNotesApi';
import AudioPlayer from '../../components/AudioPlayer';
import {hp, wp} from '../../utils/responsiveness';
import {SafeAreaView} from 'react-native';
import {tags, categories} from '../../constant/constant';
import {TabView, SceneMap} from 'react-native-tab-view';
import {set, startCase} from 'lodash';
import Entypo from 'react-native-vector-icons/Entypo';
import AudioRecorder from '../../components/AudioRecorder';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import useColors from '../../hooks/useColors';
import {styles} from '../../styles/index.style';
import {Actions, CustomModal, Dashboard, Leadlyft} from '../../components';
import {useGetUserQuery} from '../../feature/authApi';
import {useGetQuoteOfTheDayQuery} from '../../feature/quoteApi';
import moment from 'moment';
import {ToastMessage} from '../../components/ToastMessage';
import {useDisclose} from '../../hooks';
import {UserAvatar} from '../../components/UserAvatar';
import {UserMenu} from '../../components/UserMenu';
import NotesSection from '../../components/UserTabs/NotesSection';
import {notes} from '../../constant/constant';
import {useGetCategoriesQuery} from '../../feature/categoriesApi';
import {darkenColor, lightenColor} from '../../utils/common';
const capitalizeSentences = (text: string): string => {
  const sentences = text.split(/(?<=\.)\s*/);

  const capitalizedSentences = sentences.map(sentence => {
    if (sentence.trim().length === 0) {
      return sentence;
    }
    return sentence.charAt(0).toUpperCase() + sentence.slice(1);
  });

  return capitalizedSentences.join(' ');
};

const {colors} = useColors();
const {fontSizes} = useFontSizes();
export const CreateNotes = () => {
  const [index, setIndex] = useState(0);
  const [onboardingVisible, setOnboardingVisible] = useState(true);
  const [noteText, setNoteText] = useState('');
  const [voiceNoteText, setVoiceNoteText] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isMicPressed, setIsMicPressed] = useState(false);
  const [isChatPressed, setIsChatPressed] = useState(false);
  const [activeTrackId, setActiveTrackId] = useState(null);
  const [search, setSearch] = useState('');
  const [createQuickNote, {isLoading: isCreating, error: createError}] =
    useCreateQuickNoteMutation();

  const {
    data: notesData,
    error: fetchError,
    isLoading: isFetching,
    refetch,
  } = useGetAllQuickNotesQuery();
  const {data: categories, error: err} = useGetCategoriesQuery();

  const Toast = useToast();
  const [routes] = useState([
    {key: 'dashboard', title: 'Dashboard'},
    {key: 'leadlyft', title: 'Leadlyft'},
    {key: 'actions', title: 'Insights'},
  ]);
  const {isOpen, onClose, onOpen} = useDisclose();
  const [selectedNotes, setSelectedNotes] = useState([]);
  const {data, error: userError} = useGetUserQuery<any>();

  const {data: quote, error: quoteError} = useGetQuoteOfTheDayQuery<any>();

  const categoryColors = {
    personal: '#ccd5ff',
    work: '#fde4cf',
    relationship: '#ffdddd',
    'this is the testing category': '#e5e5e5',
    'test-doc': '#d8f3dc',
    'test-123': '#fef9c3',
    test: '#e6dbff',
    overall: '#d8f3dc',
    default: '#eeeeee', // ✅ Default color
  };

  const todayNotes = notesData => {
    if (!Array.isArray(notesData)) return [];

    // Get today's date in UTC format
    const todayDate = moment().utc().format('YYYY-MM-DD');

    // Filter notes created today
    const todayNotesList = notesData.filter(
      note => moment(note.createdAt).utc().format('YYYY-MM-DD') === todayDate,
    );

    // Category count map
    const categoryCount = {};

    todayNotesList.forEach(note => {
      if (note.category) {
        note.category.split(',').forEach(cat => {
          const trimmedCat = cat.trim().toLowerCase(); // Ensure case consistency

          if (trimmedCat) {
            categoryCount[trimmedCat] = (categoryCount[trimmedCat] || 0) + 1;
          }
        });
      }
    });

    // Convert category count map to array
    return Object.entries(categoryCount).map(([category, count]) => ({
      id: count.toString(), // ID will now show the number of times the category is used
      title: category,
      color: categoryColors[category] || categoryColors['default'], // Assign color
    }));
  };

  const todayCategories = todayNotes(notesData);
  const totalNotes = notesData => {
    if (!Array.isArray(notesData)) return [];

    // Category count map
    const categoryCount = {};

    notesData.forEach(note => {
      if (note.category) {
        note.category.split(',').forEach(cat => {
          const trimmedCat = cat.trim().toLowerCase(); // ✅ Ensure consistency

          if (trimmedCat) {
            categoryCount[trimmedCat] = (categoryCount[trimmedCat] || 0) + 1;
          }
        });
      }
    });

    // Convert category count map to array and remove duplicates
    return Object.entries(categoryCount).map(([category, count]) => ({
      id: count.toString(), // ID will now show the number of times the category is used
      title: startCase(category), // ✅ Convert category name to Proper Case
      color: categoryColors[category] || categoryColors['default'], // Assign color
    }));
  };

  const allCategories = totalNotes(notesData);
  const handleClose = () => {
    setOnboardingVisible(false);
  };

  const handleOpen = () => {
    setOnboardingVisible(true);
  };

  const toggleSelection = noteId => {
    if (!noteId) return; // Agar `noteId` undefined hai to function return kar dega

    setSelectedNotes(prev =>
      prev.includes(noteId)
        ? prev.filter(id => id !== noteId)
        : [...prev, noteId],
    );
  };

  const handlePress = (id: string) => {
    if (selectedTags.includes(id)) {
      setSelectedTags(selectedTags.filter(tag => tag !== id));
    } else {
      setSelectedTags([...selectedTags, id]);
    }
  };

  const handleAddNote = async () => {
    if (!noteText.trim()) {
      Toast.show({
        title: 'Note cannot be empty!',
        duration: 3000,
        status: 'error',
      });
      return;
    }

    try {
      await createQuickNote({
        description: noteText,
        category: selectedTags.join(','),
      }).unwrap();

      setNoteText('');
      setSelectedTags([]);

      Toast.show({
        title: 'Note added successfully!',
        duration: 3000,
        status: 'success',
      });

      // ✅ Notes ki API ko dubara fetch karo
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

  const formattedNotes = notesData
    ? notesData.map(item => {
        return {
          id: item.id,
          voiceRecord: item.voiceNote || null,
          title: item.description || 'No Title',
          time: moment(item.createdAt).fromNow(),
          selectedTags: item.category
            ? item.category.split(',').map(tagName => {
                const matchedTag = tags.find(tag => tag.id === tagName.trim());
                return {
                  id: tagName.trim(),
                  title: `#${tagName.trim()}`,
                  color: matchedTag ? matchedTag.color : '#cccccc',
                };
              })
            : [],
        };
      })
    : [];

  const CategoryCard = ({title, color, count}) => {
    return (
      <Box
        flex={1}
        style={{backgroundColor: color}} // ✅ Ensuring background color applies properly
        alignItems="center"
        justifyContent="center"
        p={5}
        m={2}
        borderRadius={10}
        shadowColor="#000"
        shadowOpacity={0.1}
        shadowRadius={5}
        elevation={3}
        width={120}
        height={100}
        alignSelf="center">
        <Text fontSize={18} fontWeight="bold" color={colors.dimBlack}>
          {count}
        </Text>
        <Text
          fontFamily="Poppins"
          fontSize={fontSizes.FONT_SIZE_13}
          fontWeight="700"
          textAlign="center"
          mt={2}
          color={colors.dimBlack}>
          {title}
        </Text>
      </Box>
    );
  };

  return (
    <Box flex={1} bg={'#F8F9FF'} p={'$6'}>
      <SafeAreaView style={styles.flex}>
        <ScrollView>
          <HStack justifyContent="space-between" alignItems="center">
            <HStack alignItems="center" space={'sm'}>
              <Heading
                color="$black"
                fontFamily="Poppins"
                fontWeight={'$normal'}
                fontSize={20}
                lineHeight={24}>
                Hello,
              </Heading>
              <Heading
                color="$black"
                fontFamily="Poppins-Bold"
                textTransform="capitalize"
                fontWeight={'$bold'}
                fontSize={20}
                lineHeight={24}>
                {data ? `${data?.user?.firstName}!` : 'User!'}
              </Heading>
            </HStack>
            <UserMenu handleBoard={handleOpen} />
            <UserAvatar data={data} />
          </HStack>
          {onboardingVisible && (
            <HStack justifyContent="space-between" my={hp(1.5)}>
              {/* Left Side: Onboarding Text + Icon */}
              <HStack alignItems="center">
                <Text
                  fontFamily="Poppins-Bold"
                  fontSize={fontSizes.FONT_SIZE_16}
                  fontWeight="700"
                  color={colors.onboardColor}
                  mr={wp(2)}>
                  ONBOARDING
                </Text>
                <Entypo
                  name="chevron-thin-down"
                  size={18}
                  color={colors.onboardColor}
                />
              </HStack>

              {/* Right Side: Close Button */}
              <AntDesign
                name="close"
                size={20}
                color={colors.onboardColor}
                onPress={handleClose}
              />
            </HStack>
          )}
          {/*step container */}
          <Box
            flexDirection="row"
            bg={colors.lightContainer}
            justifyContent="center"
            py={hp(1)} // paddingVertical
          >
            <Text
              fontFamily="Poppins"
              fontSize={fontSizes.FONT_SIZE_14}
              fontWeight="600"
              color={colors.black}>
              Step: Watch Video
            </Text>
          </Box>

          {/*mic and chat container */}
          <Box
            flexDirection="row"
            width="100%"
            justifyContent="center"
            mt={hp(2)}>
            <Pressable
              onPress={() => {
                setIsMicPressed(!isMicPressed);
                setIsChatPressed(false);
              }}
              borderWidth={isMicPressed ? 2 : 0}
              borderColor={isMicPressed ? colors.micBorder : 'transparent'}
              width={wp(10)}
              height={wp(10)}
              bg={colors.micBackground}
              justifyContent="center"
              alignItems="center"
              borderRadius={wp(5)}>
              <Feather name="mic" size={20} color={colors.onboardColor} />
            </Pressable>

            <Pressable
              onPress={() => {
                setIsChatPressed(!isChatPressed);
                setIsMicPressed(false);
              }}
              borderWidth={isChatPressed ? 2 : 0}
              borderColor={isChatPressed ? colors.chatBorder : 'transparent'}
              width={wp(10)}
              height={wp(10)}
              bg={colors.lightContainer}
              justifyContent="center"
              alignItems="center"
              borderRadius={wp(5)}
              ml={wp(4)}>
              <Ionicons
                name="chatbox-outline"
                size={20}
                color={colors.chatIcon}
              />
            </Pressable>
          </Box>
          {/*chat text input */}
          {isChatPressed && (
            <View>
              <Textarea
                height={hp(5.5)}
                marginTop={hp(2.5)}
                marginBottom={hp(1)}
                borderColor={colors.borderColor}>
                <TextareaInput
                  placeholder="Add your note here ..."
                  value={noteText}
                  onChangeText={text => setNoteText(text.trim())}
                />
              </Textarea>
              {noteText.length > 0 && (
                <Pressable onPress={handleAddNote} $active-opacity={0.8}>
                  <LinearGradient
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    colors={['#F58222', '#EF4136']}
                    style={{
                      justifyContent: 'center',
                      alignItems: 'center',
                      width: wp(25),
                      alignSelf: 'center',
                      height: hp(4),
                      borderRadius: wp(4),
                      flexDirection: 'row',
                    }}>
                    <Text
                      fontFamily="Poppins"
                      fontSize={'$xs'}
                      color="$white"
                      fontWeight={'bold'}
                      ml={wp(1)}>
                      Add Note
                    </Text>
                  </LinearGradient>
                </Pressable>
              )}
            </View>
          )}
          {isMicPressed && (
            <Box>
              <Textarea
                height={hp(5.5)}
                marginTop={hp(2.5)}
                marginBottom={hp(1)}
                borderColor={colors.borderColor}>
                <TextareaInput
                  placeholder="Add your voice note title here ..."
                  value={voiceNoteText}
                  onChangeText={text => setVoiceNoteText(text.trim())}
                />
              </Textarea>
              <AudioRecorder
                getAllQuickNotes={refetch}
                selectedTags={selectedTags}
                noteText={voiceNoteText}
              />
            </Box>
          )}

          {/*tags  */}
          <Box p={4}>
            <FlatList
              data={categories}
              keyExtractor={item => item.id}
              numColumns={3}
              renderItem={({item}) => {
                return (
                  <Pressable
                    marginHorizontal={wp(2)}
                    marginVertical={hp(1)}
                    onPress={() => handlePress(item.id)}
                    bg={lightenColor(item?.color, 80)}
                    borderWidth={1}
                    borderColor={
                      selectedTags.includes(item.id) ? 'black' : 'transparent'
                    }
                    px={8}
                    py={2}
                    borderRadius={8}
                    m={4}>
                    <Text color={colors.black} fontFamily="Poppins-light">
                    {"#"}{item?.leadLyftCatName}
                    </Text>
                  </Pressable>
                );
              }}
            />
          </Box>
          {/*notes section  */}
          <HStack
            alignItems="center"
            justifyContent="center"
            space={3}
            my={hp(2)}>
            <Box>
              <FontAwesome name="edit" size={20} color="black" />
            </Box>

            <Text
              fontFamily="Poppins-light"
              fontSize={18}
              fontWeight="600"
              color="black"
              ml={10}
              bottom={1.5}>
              Your Notes
            </Text>
          </HStack>

          {/*category search box  */}
          <Box
            width="90%"
            alignSelf="center"
            borderRadius={8}
            flexDirection="row">
            {/* Wrap inside Textarea */}
            <Textarea
              height={50}
              borderWidth={1}
              borderColor="#cccccc"
              flexDirection="row"
              alignItems="center"
              paddingRight={15}>
              <TextareaInput
                placeholder="Search by category or description"
                numberOfLines={1}
                width={'80%'}
                maxLength={27}
                value={search}
                onChangeText={text => setSearch(text?.trim()?.toLowerCase())}
              />
              <Feather name="search" size={20} color="#cccccc" />
            </Textarea>
          </Box>

          {selectedNotes.length > 0 && (
            <HStack
              justifyContent="space-between"
              alignItems="center"
              py={hp(1)}>
              <Text fontSize={16} color="red">
                Selected: {selectedNotes.length}
              </Text>
              <Button bg="red" px={wp(4)} py={hp(1)}>
                <Text>Delete</Text>
              </Button>
            </HStack>
          )}
          {/*notes */}
          {isFetching ? (
            <Box alignItems="center" mt={20}>
              <Spinner size="small" color="#F35B2F" />
            </Box>
          ) : formattedNotes?.length > 0 ? (
            <FlatList
              data={formattedNotes?.filter(e =>
                e?.title?.toLowerCase()?.includes(search),
              )}
              keyExtractor={item => item.id.toString()}
              renderItem={({item}) => (
                <Pressable
                  onLongPress={() => toggleSelection(item.id)}
                  p={3}
                  borderRadius={8}
                  my={2}>
                  <NotesSection
                    title={item.title}
                    time={item.time}
                    id={item.id}
                    activeTrackId={activeTrackId}
                    setActiveTrackId={setActiveTrackId}
                    selectedTags={item.selectedTags}
                    voiceNote={item.voiceRecord}
                    isSelected={selectedNotes.includes(item.id)}
                    borderColor={
                      selectedNotes.includes(item.id)
                        ? '#007BFF'
                        : colors.borderColor
                    }
                    categories={categories}
                    borderWidth={selectedNotes.includes(item.id) ? 2 : 1}
                  />
                </Pressable>
              )}
            />
          ) : (
            <Box alignItems="center" mt={20}>
              <Text color="gray">No notes found</Text>
            </Box>
          )}

          {/*todays notes  */}
          {todayCategories.length > 0 && (
            <Box mt={hp(2)}>
              {/* Title */}
              <Text
                fontFamily="Poppins"
                color={colors.black}
                fontSize={fontSizes.FONT_SIZE_15}
                fontWeight="700">
                Today's Notes
              </Text>

              {/* FlatList with Column Wrapper */}
              <FlatList
                data={todayCategories}
                numColumns={2}
                keyExtractor={item => item.id}
                renderItem={({item}) => (
                  <CategoryCard
                    title={item.title}
                    color={item.color}
                    count={item?.id}
                  />
                )}
                columnWrapperStyle={{
                  justifyContent: 'space-between',
                  marginBottom: 10,
                }} // row styles applied inline
              />
            </Box>
          )}
          {allCategories.length > 0 ? (
            <Box mt={hp(2)}>
              {/* Title */}
              <Text
                fontFamily="Poppins"
                color={colors.black}
                fontSize={fontSizes.FONT_SIZE_15}
                fontWeight="700">
                Total Notes
              </Text>

              {/* FlatList with Column Wrapper */}
              <FlatList
                data={allCategories}
                numColumns={2}
                keyExtractor={item => item.id}
                renderItem={({item}) => (
                  <CategoryCard
                    title={item.title}
                    color={item.color}
                    count={item.id}
                  />
                )}
                columnWrapperStyle={{
                  justifyContent: 'space-between',
                  marginBottom: 10,
                }} // row styles applied inline
              />
            </Box>
          ) : null}
          {/*total notes  */}
        </ScrollView>
      </SafeAreaView>
    </Box>
  );
};
