import * as React from 'react';
import Svg, {Mask, Path} from 'react-native-svg';

const ProfileSVG = (props: any) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={147}
    height={148}
    fill="none"
    {...props}>
    <Mask id="a" fill="#fff">
      <Path d="M44.2 140.942a1.113 1.113 0 0 0 .592 1.471 73.997 73.997 0 0 0 82.5-18.13A74.003 74.003 0 0 0 62.517.746 74 74 0 0 0 .686 58.296c-.132.607.263 1.2.872 1.323a1.14 1.14 0 0 0 1.334-.88 71.75 71.75 0 1 1 42.79 81.607 1.139 1.139 0 0 0-1.482.596Z" />
    </Mask>
    <Path
      stroke="#ff0000"
      strokeWidth={4}
      d="M44.2 140.942a1.113 1.113 0 0 0 .592 1.471 73.997 73.997 0 0 0 82.5-18.13A74.003 74.003 0 0 0 62.517.746 74 74 0 0 0 .686 58.296c-.132.607.263 1.2.872 1.323a1.14 1.14 0 0 0 1.334-.88 71.75 71.75 0 1 1 42.79 81.607 1.139 1.139 0 0 0-1.482.596Z"
      mask="url(#a)"
    />
  </Svg>
);
export default ProfileSVG;
