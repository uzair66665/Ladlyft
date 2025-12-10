import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

const IncompleteSVG = (props: any) => (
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
      strokeMiterlimit={10}
      strokeWidth={1.3}
      d="M5.25 10.5H9M5.25 4.47 2.437 1.657M5.22 1.688 2.407 4.5M5.25 7.5h6M7.5 1.5H12c2.498.135 3.75 1.058 3.75 4.492V12M2.25 6.757v5.228c0 3.007.75 4.515 4.5 4.515h4.5"
    />
    <Path
      stroke="#385FF9"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.3}
      d="m15.75 12-4.5 4.5v-2.25c0-1.5.75-2.25 2.25-2.25h2.25Z"
    />
  </Svg>
);
export default IncompleteSVG;
