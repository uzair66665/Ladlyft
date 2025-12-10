import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

const ToolboxSVG = (props: any) => (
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
      strokeMiterlimit={10}
      strokeWidth={1.5}
      d="M7.333 20.167h7.334c3.685 0 4.345-1.476 4.537-3.273l.688-7.333c.247-2.237-.395-4.061-4.309-4.061H6.417c-3.914 0-4.556 1.824-4.309 4.06l.688 7.334c.192 1.797.852 3.273 4.537 3.273ZM7.333 5.5v-.733c0-1.623 0-2.934 2.934-2.934h1.466c2.934 0 2.934 1.311 2.934 2.934V5.5"
    />
    <Path
      stroke={props.color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeMiterlimit={10}
      strokeWidth={1.5}
      d="M12.833 11.917v.935c0 .999-.009 1.815-1.833 1.815-1.815 0-1.833-.807-1.833-1.806v-.944c0-.917 0-.917.916-.917h1.834c.916 0 .916 0 .916.917ZM19.846 10.083a15.111 15.111 0 0 1-7.013 2.769M2.402 10.33a14.925 14.925 0 0 0 6.765 2.53"
    />
  </Svg>
);
export default ToolboxSVG;
