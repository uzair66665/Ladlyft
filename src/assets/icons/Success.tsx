import * as React from 'react';
import Svg, {LinearGradient, Stop, Path} from 'react-native-svg';

const SuccessSVG = (props: any) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={30}
    height={30}
    viewBox="0 0 48 48"
    {...props}>
    <LinearGradient
      id="a"
      x1={9.858}
      x2={38.142}
      y1={9.858}
      y2={38.142}
      gradientUnits="userSpaceOnUse">
      <Stop offset={0} stopColor="#21ad64" />
      <Stop offset={1} stopColor="#088242" />
    </LinearGradient>
    <Path
      fill="url(#a)"
      d="M44 24c0 11.045-8.955 20-20 20S4 35.045 4 24 12.955 4 24 4s20 8.955 20 20z"
    />
    <Path
      d="M32.172 16.172 22 26.344l-5.172-5.172a2 2 0 0 0-2.828 0l-1.414 1.414a2 2 0 0 0 0 2.828l8 8a2 2 0 0 0 2.828 0l13-13a2 2 0 0 0 0-2.828L35 16.172a2 2 0 0 0-2.828 0z"
      opacity={0.05}
    />
    <Path
      d="m20.939 33.061-8-8a1.5 1.5 0 0 1 0-2.121l1.414-1.414a1.5 1.5 0 0 1 2.121 0L22 27.051l10.525-10.525a1.5 1.5 0 0 1 2.121 0l1.414 1.414a1.5 1.5 0 0 1 0 2.121l-13 13a1.501 1.501 0 0 1-2.121 0z"
      opacity={0.07}
    />
    <Path
      fill="#fff"
      d="m21.293 32.707-8-8a.999.999 0 0 1 0-1.414l1.414-1.414a.999.999 0 0 1 1.414 0L22 27.758l10.879-10.879a.999.999 0 0 1 1.414 0l1.414 1.414a.999.999 0 0 1 0 1.414l-13 13a.999.999 0 0 1-1.414 0z"
    />
  </Svg>
);
export default SuccessSVG;
