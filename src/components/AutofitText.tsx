import { AnimatePresence, motion } from "motion/react";
interface Props {
  text: string;
  className?: string;
}

function getFontSize(text: string): string {
  const len = text.length;

  if (len <= 5) return "text-[8vh]";
  if (len <= 8) return "text-[7vh]";
  if (len <= 12) return "text-[5vh]";
  if (len <= 15) return "text-[3.5vh]";
  return "text-[3vh]";
}

export default function AutoFitText({ text, className = "" }: Props) {
  return (
    <AnimatePresence mode="popLayout">
      <motion.div
        key={text}
        initial={{ y: "-2vh", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: "4vh", opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className={`
        ${getFontSize(text)}
        whitespace-nowrap
        overflow-hidden
        text-center
        font-semibold
        leading-none
        ${className}
        `}
      >
        {text}
      </motion.div>
    </AnimatePresence>
  );
}
