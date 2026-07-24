import { AnimatePresence, motion } from "motion/react";
import closeIcon from "/src/assets/close.svg";

type Props = {
  toClose: () => void;
  option: {};
};

export default function ItemOption({ toClose, option }: Props) {
  return (
    <motion.div
      key="option-tab"
      className="absolute bottom-0 w-screen h-[55vh] bg-cwhite rounded-t-3xl z-100"
      initial={{ y: "55vh" }}
      animate={{ y: 0 }}
      exit={{ y: "55vh" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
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
      <div
        key="option-contents"
        className="absolute inset-x-0 h-[48vh] bottom-0 flex flex-col pt-2 px-6 overflow-y-auto overflow-x-hidden items-center gap-3"
      >
        <div className="bg-cblack w-[80vw] min-h-60"></div>
        <div className="w-screen min-h-[20vh] px-6">
          <h1 className="text-3xl text-cblack">Size</h1>
          <div className="flex gap-5 w-full justify-around">
            <h1 className="text-3xl">S</h1>
            <h1 className="text-3xl">M</h1>
            <h1 className="text-3xl">L</h1>
          </div>
        </div>
        <div className="bg-cblack w-30 min-h-[60vh]"></div>
      </div>
    </motion.div>
  );
}
