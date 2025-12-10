import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

const PassVisibleSVG = (props: any) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={18}
    fill="none"
    {...props}>
    <Path
      stroke="#87807D"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.2}
      d="M11.685 9c0 1.485-1.2 2.685-2.685 2.685A2.682 2.682 0 0 1 6.315 9c0-1.485 1.2-2.685 2.685-2.685s2.685 1.2 2.685 2.685Z"
    />
    <Path
      stroke="#87807D"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.2}
      d="M9 15.203c2.648 0 5.115-1.56 6.832-4.26.675-1.058.675-2.835 0-3.893C14.115 4.35 11.648 2.79 9 2.79c-2.647 0-5.115 1.56-6.832 4.26-.676 1.058-.676 2.835 0 3.893 1.717 2.7 4.184 4.26 6.832 4.26Z"
    />
  </Svg>
);
export default PassVisibleSVG;
