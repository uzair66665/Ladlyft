import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

const CheckListSVG = (props: any) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={18}
    fill="#5b5e63"
    viewBox="0 0 24 24"
    {...props}>
    <Path
      stroke="#5b5e63"
      d="M11 7H2v2h9zm0 8H2v2h9zm5.34-4L12.8 7.46l1.41-1.41 2.12 2.12 4.24-4.24L22 5.34zm0 8-3.54-3.54 1.41-1.41 2.12 2.12 4.24-4.24L22 13.34z"
    />
  </Svg>
);
export default CheckListSVG;
