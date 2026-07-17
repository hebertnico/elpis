import { AnimatePresence, motion } from "motion/react";
import cartIcon from "/src/assets/cartIcon.svg";
// import { useState } from "react";
import { useLocation } from "react-router-dom";

type Props = {
  onNavigate: (path: string) => void;
};

export default function CartButton({ onNavigate }: Props) {
  const location = useLocation();

  //  const [openCart, setOpenCart]=useState(false)

  return (
    <motion.div
      className="relative size-18"
      whileTap={{ scale: 0.8 }}
      transition={{ duration: 0.2 }}
    >
      <AnimatePresence>
        {!["/cart", "/shipping"].includes(location.pathname) && (
          <motion.div
            className=" flex place-content-center"
            onClick={() => onNavigate("/cart")}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
          >
            <motion.div
              className="size-18 bg-cwhite rounded-full backdrop-blur-md shadow-md"
              transition={{ duration: 0.4 }}
              // animate={{ scale: openCart ? 2 : 1, x: openCart ? "150%":0 ,y: openCart ? "-500%":0   }}
              // onClick={() => {console.log(openCart);setOpenCart(!openCart)
              // }}
            />
            <img
              src={cartIcon}
              className="absolute size-10 top-[54%] left-[47%] -translate-1/2"
              alt=""
              // onClick={() => {console.log(openCart);setOpenCart(!openCart)}}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
