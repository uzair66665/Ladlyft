import * as React from 'react';
import Svg, {Path} from 'react-native-svg';

const AlertSVG = (props: any) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={18}
    fill="#ffffff"
    viewBox="0 0 24 24"
    {...props}>
    <Path
      stroke={'#ffffff'}
      d="M12 5.99 19.53 19H4.47L12 5.99M12 2 1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"
    />
  </Svg>
);
export default AlertSVG;
