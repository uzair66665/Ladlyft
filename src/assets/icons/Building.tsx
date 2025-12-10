import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

const BuildingSVG = (props: any) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width}
    height={props.height}
    fill="none"
    {...props}>
    <Path
      stroke="#87807D"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeMiterlimit={10}
      strokeWidth={1.3}
      d="M9.75 16.5h-6c-1.5 0-2.25-.75-2.25-2.25v-6C1.5 6.75 2.25 6 3.75 6H7.5v8.25c0 1.5.75 2.25 2.25 2.25ZM7.582 3c-.06.225-.082.473-.082.75V6H3.75V4.5c0-.825.675-1.5 1.5-1.5h2.332ZM10.5 6v3.75M13.5 6v3.75M12.75 12.75h-1.5a.752.752 0 0 0-.75.75v3h3v-3a.752.752 0 0 0-.75-.75ZM4.5 9.75v3"
    />
    <Path
      stroke="#87807D"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeMiterlimit={10}
      strokeWidth={1.3}
      d="M7.5 14.25V3.75c0-1.5.75-2.25 2.25-2.25h4.5c1.5 0 2.25.75 2.25 2.25v10.5c0 1.5-.75 2.25-2.25 2.25h-4.5c-1.5 0-2.25-.75-2.25-2.25Z"
    />
  </Svg>
);
export default BuildingSVG;
