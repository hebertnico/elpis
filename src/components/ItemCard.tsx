import { useState } from "react";

type Props = {
  selectFlavor: (index: number) => void;
  name: string;
  pic?: string;
  index: number;
  selected: boolean;
};

export default function ItemCard({ selectFlavor, name, pic, index, selected }: Props) {

  return (
    <div className="relative flex flex-col items-center justify-center w-[40vw] h-[45vw] py-4 bg-sand rounded-lg"
    onClick={(e) => {
      e.stopPropagation();
      selectFlavor(index);
    }}>
      {selected && (
        <>
          <div className="absolute top-0 left-0 w-full h-full border-5 border-green-400 rounded-lg "></div>
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full "></div>
        </>
      )}
      <div className="flex-none w-[28vw] h-[28vw] bg-sea rounded-full"></div>
      <div className="flex justify-center w-[30vw] pt-2">
        <p className="text-[2.5vh]">{name}</p>
      </div>
      {/* <div className="flex items-center w-[35vw] justify-between h-full gap-2.5 rounded-lg">
        <button className="size-[7vw] rounded-lg bg-cyellow font-bold text-[2vh]"
          onClick={() => setQuantity(Math.max(0, quantity - 1))}
        >
          -
        </button>
        <p className="font-bold text-[2.5vh]">{quantity}</p>
        <button className="size-[7vw] rounded-lg bg-cyellow font-bold text-[2vh]"
          onClick={() => setQuantity(quantity + 1)}
        >
          +
        </button>
      </div> */}
    </div>
  );
}
