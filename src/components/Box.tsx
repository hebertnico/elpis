import { useState } from "react";

type Props = {
  openOpt: (index: number) => void;
  option: {
    name: string;
  };
  index: number;
};

export default function Box({ openOpt, option, index }: Props) {
  return (
    <div className="relative flex flex-col items-center w-[88vw] h-[42vw] py-3 bg-cwhite rounded-lg"
    onClick={(e) => {
      e.stopPropagation();
      openOpt(index);
    }}>
      <div className="flex-none w-[28vw] h-[28vw] bg-sea rounded-xl"></div>
      <div className="flex justify-center w-[30vw] pt-2">
        <p className="text-[2.5vh]">{option.name}</p>
      </div>
    </div>
  );
}
