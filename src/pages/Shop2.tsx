import { useRef, useState } from "react";
import AutoFitText from "../components/AutofitText";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import ItemOption from "../components/ItemOption";
import ItemCard from "../components/ItemCard";
import Box from "../components/Box";

const photos = [
  "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://plus.unsplash.com/premium_photo-1690349404224-53f94f20df8f?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://plus.unsplash.com/premium_photo-1688497831503-235238709bd2?q=80&w=756&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1669791777188-301b370d05f8?q=80&w=804&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

const titles = ["XYZAB", "PQRSSDTA", "MNOPQKL", "CDEF"];

const options = [
  {
    name: "Uno",
    color: ["white", "red", "black"],
    sleeves: ["long", "short"],
  },
  {
    name: "Due",
    color: ["white", "red", "black"],
  },
  {
    name: "Tre",
    color: ["white", "red", "black"],
    sleeves: ["long", "short"],
  },
  {
    name: "Cinque",
    color: ["white", "red", "black"],
  },
];

export default function Shop() {
  const [dir, setDir] = useState<boolean>(false);
  const [opt, setOpt] = useState<boolean>(false);
  const [index, setIndex] = useState(1);
  // const constraintsRef = useRef<HTMLDivElement | null>(null);
  // const nextPhoto = () => {
  //   setIndex((current) => (current + 1) % photos.length);
  //   setDir(() => true);
  // };

  // const prevPhoto = () => {
  //   setIndex((current) => (current - 1 + photos.length) % photos.length);
  //   setDir(() => false);
  // };
  const toClose = () => {
    setOpt(false);
  };
  const openOpt = (index: number) => {
    setIndex(index);
    setOpt(true);
  };
  // const x = useMotionValue(50);
  // const smoothX = useSpring(x, {
  //   stiffness: 300,
  //   damping: 35,
  //   mass: 0.8,
  // });

  // const clipPath = useTransform(smoothX, (v) => `inset(0 ${100 - v}% 0 0)`);
  // const handleLeft = useTransform(smoothX, (v) => `${v}%`);
  return (
    <div className="relative bg-cblack h-[150vh] w-screen top-[10vw]">
     <div className="absolute left-1/2 top-[2vh] -translate-x-1/2 w-[90vw] flex flex-col items-center gap-y-4 ">
     
      {/* <ItemCard name="albius"/>
      <ItemCard name="fior"/>
      <ItemCard name="leche"/> */}
      <Box openOpt={openOpt} option={options[0]} index={0} />
      <Box openOpt={openOpt} option={options[1]} index={1} />
      <Box openOpt={openOpt} option={options[2]} index={2} />
      <Box openOpt={openOpt} option={options[3]} index={3} />
     </div>
           <AnimatePresence>
             {opt && <ItemOption toClose={toClose} option={options[index]} />}
           </AnimatePresence>
    </div>
  );
}
