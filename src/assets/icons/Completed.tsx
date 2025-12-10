import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

const CompletedSVG = (props: any) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={18}
    fill="none"
    {...props}>
    <Path
      stroke="#385FF9"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.3}
      d="M6.75 16.5h4.5c3.75 0 5.25-1.5 5.25-5.25v-4.5C16.5 3 15 1.5 11.25 1.5h-4.5C3 1.5 1.5 3 1.5 6.75v4.5C1.5 15 3 16.5 6.75 16.5Z"
    />
    <Path
      stroke="#385FF9"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.3}
      d="m5.813 9 2.122 2.122 4.253-4.245"
    />
  </Svg>
);
export default CompletedSVG;
