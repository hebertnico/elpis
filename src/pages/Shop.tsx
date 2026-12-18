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
    name: "Dos",
    color: ["white", "red", "black"],
  },
  {
    name: "Tres",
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
  const [index, setIndex] = useState(0);
  const constraintsRef = useRef<HTMLDivElement | null>(null);
  const nextPhoto = () => {
    setIndex((current) => (current + 1) % photos.length);
    setDir(() => true);
  };

  const prevPhoto = () => {
    setIndex((current) => (current - 1 + photos.length) % photos.length);
    setDir(() => false);
  };
  const toClose = () => {
    setOpt(false);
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
    <div className="relative bg-cblack h-screen w-screen">
      {/* <h1 className="text-sand text-6xl font-bold text-center">SHOP</h1> */}
      {/* page num */}
      <div className="absolute top-4 left-1/2 z-20 -translate-1/2 flex gap-3">
        {titles.map((e, i) => (
          <motion.div
            layout
            key={e}
            animate={{ scale: i === index ? 2 : 1 }}
            className="size-2 bg-cred rounded-full"
          />
        ))}
      </div>
      {/* background photo */}
      <div className="relative h-[60vh] overflow-hidden" ref={constraintsRef}>
        {/* <img
          className="absolute w-screen h-full object-cover mask-radial-[120%_100%] mask-radial-from-85% mask-radial-at-top"
          src="https://plus.unsplash.com/premium_photo-1690349404224-53f94f20df8f?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        /> */}
        <AnimatePresence mode="popLayout">
          <motion.img
            layout
            className="absolute w-screen h-full object-cover mask-radial-[120%_100%] mask-radial-from-85% mask-radial-at-top"
            src={photos[index]}
            key={photos[index]}
            initial={
              dir
                ? { clipPath: "inset(0 100% 0 0)" }
                : { clipPath: "inset(0 0 0 100%)" }
            }
            animate={{ clipPath: "inset(0 0 0 0)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </AnimatePresence>
        {/* <motion.div
          drag="x"
          dragConstraints={constraintsRef}
          style={{ left: handleLeft }}
          // dragMomentum={false}
          onDrag={(_, info) => {
            const width = constraintsRef.current?.offsetWidth || 1;
            const percent =
              ((info.point.x -
                (constraintsRef.current?.getBoundingClientRect().left || 0)) /
                width) *
              100;
            x.set(Math.max(0, Math.min(100, percent)));
          }}
          className="absolute h-full w-20 bg-cyellow/30 "
        /> */}
      </div>
      {/* hide leak */}
      <div className="absolute top-[58vh] w-screen h-[2vh] bg-cblack" />
      {/* prev next */}
      <div className="absolute top-0 w-screen h-[60vh] flex justify-between gap-0">
        <div onClick={prevPhoto} className="h-full w-[50vw]">
          P
        </div>
        <div onClick={nextPhoto} className="h-full w-[50vw] text-right">
          N
        </div>
      </div>
      {/* center img */}
      <div className="absolute top-[60vh] left-1/2 bg-cwhite size-[40vw] rounded-2xl -translate-1/2">
        <img />
      </div>
      <button
        className="absolute h-[5vh] w-[40vw] top-[75vh] left-1/2 rounded-xl -translate-1/2 bg-cwhite"
        onClick={() => setOpt(true)}
      >
        Add to cart
      </button>
      {/* title */}
      <motion.div
        layout
        className="absolute text-center left-1/2 -translate-1/2 w-[78vw] h-[8vh] flex items-center justify-center"
        style={{
          top: opt ? "35vh" : "84vh",
          color: opt ? "var(--color-cblack)" : "var(--color-cred)",
        }}
        animate={{ scale: opt ? 1.45 : 1 }}
      >
        <AutoFitText text={titles[index]} className="" />
      </motion.div>

      {/* Option pop up */}
      <AnimatePresence>
        {opt && <ItemOption toClose={toClose} option={options[index]} />}
      </AnimatePresence>
    </div>
  );
}
