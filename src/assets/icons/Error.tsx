import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

const ErrorSVG = (props: any) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={30}
    height={30}
    viewBox="0 0 48 48"
    {...props}>
    <Path
      fill="#f44336"
      d="M44 24c0 11.045-8.955 20-20 20S4 35.045 4 24 12.955 4 24 4s20 8.955 20 20z"
    />
    <Path
      fill="#fff"
      d="m29.656 15.516 2.828 2.828-14.14 14.14-2.828-2.828 14.14-14.14z"
    />
    <Path
      fill="#fff"
      d="m32.484 29.656-2.828 2.828-14.14-14.14 2.828-2.828 14.14 14.14z"
    />
  </Svg>
);
export default ErrorSVG;
