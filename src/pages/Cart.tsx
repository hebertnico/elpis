import { motion } from "motion/react";
import CartItem from "../components/CartItem";

export default function Cart() {
  return (
    <div className="relative bg-cwhite h-screen w-screen">
      <div className="absolute top-[3vh] left-[10vw]">
        <h1 className="font-bold text-[5vh] text-cblack">CART</h1>
      </div>
      <div className="absolute top-[12vh] left-[5vw] w-[88vw] h-[85vh] flex flex-col gap-[2vh]">
        <CartItem name="Goarr" color="White" type="Tamb" qty={2} />
        <CartItem name="Abcdef" color="Birong" type="Long Sleeves" qty={2} />
        <CartItem name="Goarr" color="White" type="Tamb" qty={100} />
      </div>
      <div className="absolute bottom-4 left-[7vw] h-[8vh] w-[65vw] z-90">
        <motion.div
          className="relative size-full flex items-center justify-center bg-cblack rounded-full shadow-cblack shadow-lg/30"
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.2 }}
          // onClick={() => onNavigate("/cart")}
        >
          <h1 className="font-semibold text-cwhite text-[3.4vh] tracking-wider">
            Order
          </h1>
        </motion.div>
      </div>
    </div>
  );
}
