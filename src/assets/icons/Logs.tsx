import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

const LogsSVG = (props: any) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={22}
    height={22}
    fill="none"
    {...props}>
    <Path
      stroke={props.color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M20.167 9.167v4.583c0 4.583-1.834 6.417-6.417 6.417h-5.5c-4.583 0-6.417-1.834-6.417-6.417v-5.5c0-4.583 1.834-6.417 6.417-6.417h4.583"
    />
    <Path
      stroke={props.color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M20.167 9.167H16.5c-2.75 0-3.667-.917-3.667-3.667V1.833l7.334 7.334ZM6.417 11.917h5.5M6.417 15.583h3.666"
    />
  </Svg>
);
export default LogsSVG;
