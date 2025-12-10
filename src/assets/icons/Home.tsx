import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

const HomeSVG = (props: any) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={22}
    height={22}
    fill="none"
    {...props}>
    <Path
      fill={props.color}
      d="m18.37 6.252-5.28-3.694c-1.44-1.009-3.648-.954-5.033.119L3.465 6.26c-.917.715-1.64 2.182-1.64 3.337v6.324a4.245 4.245 0 0 0 4.234 4.245h9.882a4.237 4.237 0 0 0 4.235-4.235V9.717c0-1.238-.798-2.76-1.806-3.465ZM11.687 16.5a.692.692 0 0 1-.687.688.692.692 0 0 1-.688-.688v-2.75c0-.376.312-.688.688-.688.376 0 .688.312.688.688v2.75Z"
    />
  </Svg>
);
export default HomeSVG;
