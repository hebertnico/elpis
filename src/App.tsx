import { useState } from "react";
import Navbar from "./components/Navbar";
import { Route, Routes, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop2";
import { AnimatePresence, motion } from "motion/react";
import CartButton from "./components/CartButton";
import Cart from "./pages/Cart";
import Shipping from "./pages/Shipping";

function App() {
  const [overlayVisible, setOverlayVisible] = useState<boolean>(false);
  const [overlayX, setOverlayX] = useState<string>("right-4 bg-cblack");
  const navigate = useNavigate();

  const goTo = (path: string) => {
    if (path === "/cart") {
      setOverlayX("left-4 bg-cwhite");
    } else {
      setOverlayX("right-4 bg-cblack");
    }

    setOverlayVisible(true);

    setTimeout(() => {
      navigate(path);

      setTimeout(() => {
        setOverlayVisible(false);
      }, 600);
    }, 500);
  };

  return (
    <div className="relative h-full w-screen">
      <div className="fixed top-0 left-0 w-screen h-[10vw] bg-blaze z-100">ludico</div>
      <div className="fixed bottom-4 right-4 z-100">
        <Navbar onNavigate={goTo} />
      </div>
      <div className="fixed bottom-4 left-4 z-90">
        <CartButton onNavigate={goTo} />
      </div>
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/shipping" element={<Shipping />} />
      </Routes>
      
      <AnimatePresence>
        {overlayVisible && (
          <>
            <motion.div
              key="page-overlay-back"
              className={`fixed bottom-4 right-4 bg-cyellow size-20 z-50 rounded-full`}
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 1, scale: 26 }}
              exit={{ opacity: 0, scale: 26 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
            <motion.div
              key="page-overlay-mid"
              className={`fixed bottom-4 right-4 bg-cred size-20 z-50 rounded-full`}
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 1, scale: 26 }}
              exit={{ opacity: 0, scale: 26 }}
              transition={{ duration: 0.6, ease: "easeInOut", delay: 0.02 }}
            />
            <motion.div
              key="page-overlay"
              className={`fixed bottom-4 ${overlayX} size-20 z-50 rounded-full`}
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 1, scale: 26 }}
              exit={{ opacity: 0, scale: 26 }}
              transition={{ duration: 0.8, ease: "easeInOut", delay: 0.12 }}
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
