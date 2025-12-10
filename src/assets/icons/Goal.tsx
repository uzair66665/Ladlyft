import * as React from "react";
import Svg, { Path } from "react-native-svg";

export const Goal = (props: any) => {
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
      className="prefix__lucide prefix__lucide-goal prefix__text-black/90"
      {...props}
    >
      <Path d="M12 13V2l8 4-8 4M20.561 10.222a9 9 0 11-12.55-5.29M8.002 9.997a5 5 0 108.9 2.02" />
    </Svg>
  );
}

