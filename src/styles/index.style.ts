import {StyleSheet} from 'react-native';
import useColors from '../hooks/useColors';
import useFontSizes from '../hooks/useFontSizes';
import {hp, wp} from '../utils/responsiveness';
const {colors} = useColors();
const {fontSizes} = useFontSizes();
export const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  flexGrow: {
    flexGrow: 1,
  },
  gradient_button: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    paddingTop: 10,
    paddingBottom: 10,
    borderRadius: 50,
    width: 150,
  },
  doughnut_chart: {
    width: 320,
    height: 320,
  },
  dashboard_button: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 10,
  },
  dashboard_action_button: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 5,
  },

  micContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    marginTop: hp(2),
  },
  backgroundMic: {
    width: wp(10),
    height: wp(10),
    backgroundColor: colors.micBackground,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: wp(5),
  },
  backgroundChat: {
    width: wp(10),
    height: wp(10),
    backgroundColor: colors.lightContainer,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: wp(5),
    marginLeft: wp(4),
  },

  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'center',
    padding: 10,
  },
  tag: {
    paddingHorizontal: wp(3),
    paddingVertical: hp(1),
    borderRadius: wp(3),
    borderWidth: 2,
    marginHorizontal: wp(2),
  },
  text: {
    fontSize: 16,
    color: colors.tagTextColor,
  },

  editIconStyle: {
    top: hp(0.2),
  },
});
