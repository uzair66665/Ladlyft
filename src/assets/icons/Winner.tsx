import * as React from "react";
import Svg, { Path, Circle } from "react-native-svg";

export const Winner = (props: any)  =>{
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
      className="prefix__lucide prefix__lucide-award prefix__text-black/90"
      {...props}
    >
      <Path d="M15.477 12.89l1.515 8.526a.5.5 0 01-.81.47l-3.58-2.687a1 1 0 00-1.197 0l-3.586 2.686a.5.5 0 01-.81-.469l1.514-8.526" />
      <Circle cx={12} cy={8} r={6} />
    </Svg>
  );
}

