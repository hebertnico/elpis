import { AnimatePresence, motion } from "motion/react";
import closeIcon from "/src/assets/close.svg";
import ItemCard from "./ItemCard";
import { useState } from "react";

type Props = {
  toClose: () => void;
  option: {
    name: string;
  };
};

export default function ItemOption({ toClose, option }: Props) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectFlavor = (index: number) => {
    setSelectedIndex(index);
  }
  return (
    <motion.div
      key="option-tab"
      className="fixed bottom-0 w-screen h-[90vh] bg-cwhite rounded-t-3xl z-200"
      initial={{ y: "90vh" }}
      animate={{ y: 0 }}
      exit={{ y: "90vh" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <h1 className="absolute top-6 left-8 text-3xl text-cblack">{option.name}</h1>
      <img
        src={closeIcon}
        className="absolute size-7 top-5 right-5"
        alt=""
        onClick={(e) => {
          e.stopPropagation();
          toClose();
        }}
      />
      <div
        key="option-contents"
        className="absolute left-1/2 top-[8vh] -translate-x-1/2 w-[90vw] grid grid-cols-2 justify-start justify-items-center-safe overflow-y-auto pt-2 gap-y-5"
      >
        <ItemCard selectFlavor={selectFlavor} name="albius" index={0} selected={selectedIndex === 0} />
        <ItemCard selectFlavor={selectFlavor} name="fior" index={1} selected={selectedIndex === 1} />
        <ItemCard selectFlavor={selectFlavor} name="leche" index={2} selected={selectedIndex === 2} />
        <ItemCard selectFlavor={selectFlavor} name="albius" index={3} selected={selectedIndex === 3} />
        <ItemCard selectFlavor={selectFlavor} name="fior" index={4} selected={selectedIndex === 4} />
        <ItemCard selectFlavor={selectFlavor} name="leche" index={5} selected={selectedIndex === 5} />
        <ItemCard selectFlavor={selectFlavor} name="leche" index={6} selected={selectedIndex === 6} />
        <ItemCard selectFlavor={selectFlavor} name="leche" index={7} selected={selectedIndex === 7} />
      </div>
      <div className="absolute bottom-0 left-0 flex content-center w-full h-[20vh] bg-cwhite z-200">
        <div className="w-[28vw] h-[28vw] bg-sea rounded-lg"></div>
      </div>
    </motion.div>
  );
}
