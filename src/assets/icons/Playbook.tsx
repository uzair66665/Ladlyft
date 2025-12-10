import * as React from "react";
import Svg, { Path } from "react-native-svg";

export const Playbook = (props:any) => {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" {...props}>
      <Path
        d="M8 2v3m8-3v3m-9 6h8m-8 4h5m3 7H9c-5 0-6-2.06-6-6.18V9.65c0-4.7 1.67-5.96 5-6.15h8c3.33.18 5 1.45 5 6.15V16"
        stroke="#75706E"
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M21 16l-6 6v-3c0-2 1-3 3-3h3z"
        stroke="#75706E"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
