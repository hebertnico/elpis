import { AnimatePresence, motion } from "motion/react";
import closeIcon from "/src/assets/close.svg";

type Props = {
  toClose: () => void;
};

export default function ItemOption({ toClose }: Props) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="option-tab"
        className="absolute bottom-0 w-screen h-[55vh] bg-cwhite rounded-t-3xl z-100"
        initial={{ y: "55vh" }}
        animate={{ y: 0 }}
        exit={{ y: "-55vh" }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <h1 className="absolute top-6 left-8 text-3xl text-cblack">Options</h1>
        <img
          src={closeIcon}
          className="absolute size-7 top-5 right-5"
          alt=""
          onClick={(e) => {
            e.stopPropagation();
            toClose();
          }}
        />
        <div className="absolute top-18 w-screen flex pt-2 px-6">
          <div className="bg-cblack size-30 "></div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
