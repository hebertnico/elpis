import { useState } from "react";
//import { Link } from "react-router-dom";
import closeIcon from "/src/assets/close.svg";
import menuIcon from "/src/assets/menu.svg";
import bagIcon from "/src/assets/bag.svg";
import homeIcon from "/src/assets/home.svg";
import { AnimatePresence, motion } from "motion/react";
import { useLocation } from "react-router-dom";

type Props = {
  onNavigate: (path: string) => void;
};

const Navbar = ({ onNavigate }: Props) => {
  const [hidden, setHidden] = useState(true);
  const location = useLocation();

  return (
    <div
      className="relative"
      // transition={{ type: "tween" }}
      // onClick={()=>console.log("nav")}
    >
      <motion.div
        id="navRound"
        className="relative size-18 bg-cwhite rounded-full shadow-cblack shadow-lg/30 z-50"
        transition={{ duration: 0.3 }}
        animate={{
          scale: hidden ? 1 : 6,
          x: hidden ? 0 : "50%",
          y: hidden ? 0 : "50%",
        }}
        onClick={() => setHidden(!hidden)}
      >
        <motion.img
          src={menuIcon}
          className="absolute size-12 top-[50%] left-[50%] -translate-1/2"
          alt=""
          animate={{ opacity: hidden ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        />
        <AnimatePresence>
          {!hidden && (
            <>
              <motion.div
                className="absolute top-[8%] left-[28%] size-4 bg-cyellow rounded-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <img
                  src={bagIcon}
                  className="absolute size-2.5 top-[50%] left-[50%] -translate-1/2"
                  alt=""
                  onClick={() => {
                    if (location.pathname != "/shop") {
                      onNavigate("/shop");
                    }
                  }}
                />
              </motion.div>
              <motion.div
                className="absolute top-[28%] left-[8%] size-4 bg-cyellow rounded-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <img
                  src={homeIcon}
                  className="absolute size-2.5 top-[50%] left-[50%] -translate-1/2"
                  alt=""
                  onClick={() => {
                    if (location.pathname != "/") {
                      onNavigate("/");
                    }
                  }}
                />
              </motion.div>
              <motion.div
                className="absolute top-[33%] left-[33%] size-3 bg-cyellow rounded-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <img
                  src={closeIcon}
                  className="absolute size-1.5 top-[50%] left-[50%] -translate-1/2"
                  alt=""
                />
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {!hidden && (
          <motion.div
            id="overlay"
            className="fixed inset-0 bg-sea/40 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => {
              setHidden(true);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
