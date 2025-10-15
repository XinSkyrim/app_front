import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function VirtualAvatar() {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 200);
    }, 3000 + Math.random() * 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <motion.div
      className="relative w-24 h-24"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Face background */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#A3B18A] to-[#7E8C77] shadow-[0_3px_15px_rgba(0,0,0,0.08)]" />
      
      {/* Face features */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-20 h-20">
          {/* Eyes */}
          <motion.div
            className="absolute top-6 left-4 w-2 h-2.5 bg-white rounded-full"
            animate={{ scaleY: blink ? 0.1 : 1 }}
            transition={{ duration: 0.1 }}
          />
          <motion.div
            className="absolute top-6 right-4 w-2 h-2.5 bg-white rounded-full"
            animate={{ scaleY: blink ? 0.1 : 1 }}
            transition={{ duration: 0.1 }}
          />
          
          {/* Smile */}
          <motion.svg
            className="absolute bottom-5 left-1/2 -translate-x-1/2"
            width="24"
            height="12"
            viewBox="0 0 24 12"
            fill="none"
            initial={{ d: "M 2 2 Q 12 2 22 2" }}
            animate={{ d: "M 2 2 Q 12 8 22 2" }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            <path
              d="M 2 2 Q 12 8 22 2"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
          </motion.svg>
        </div>
      </div>
    </motion.div>
  );
}
