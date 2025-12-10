import * as React from "react";
import Svg, { Path } from "react-native-svg";

export const Timer = (props: any) => {
  return (
    <Svg
      width={25}
      height={25}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#1F1F1F"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="prefix__lucide prefix__lucide-timer-reset"
      {...props}
    >
      <Path d="M10 2h4M12 14v-4M4 13a8 8 0 018-7 8 8 0 11-5.3 14L4 17.6" />
      <Path d="M9 17H4v5" />
    </Svg>
  );
}

