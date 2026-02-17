import { motion } from "motion/react";
import { useState } from "react";

interface DeviceMockupProps {
  type: "iphone" | "android" | "tablet";
  variant?: string;
  content: React.ReactNode;
  delay?: number;
}

export function DeviceMockup({ type, variant, content, delay = 0 }: DeviceMockupProps) {
  const [isHovered, setIsHovered] = useState(false);

  const getDeviceStyle = () => {
    switch (type) {
      case "iphone":
        return {
          width: "350px",
          aspectRatio: "9/19.5",
          borderRadius: "50px",
          padding: "12px",
        };
      case "android":
        return {
          width: "340px",
          aspectRatio: "9/19",
          borderRadius: "40px",
          padding: "10px",
        };
      case "tablet":
        return {
          width: "600px",
          aspectRatio: "4/3",
          borderRadius: "30px",
          padding: "16px",
        };
    }
  };

  const deviceStyle = getDeviceStyle();

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative"
    >
      {/* Device Frame */}
      <motion.div
        style={deviceStyle}
        animate={{ 
          scale: isHovered ? 1.05 : 1,
          rotateY: isHovered ? 5 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="relative mx-auto bg-gradient-to-br from-gray-900 via-gray-800 to-black shadow-2xl border-4 border-gray-700"
      >
        {/* Notch/Camera for iPhone */}
        {type === "iphone" && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-3xl z-20">
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-gray-900 rounded-full"></div>
          </div>
        )}

        {/* Camera for Android */}
        {type === "android" && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-3 h-3 bg-gray-900 rounded-full z-20 border border-gray-700"></div>
        )}

        {/* Screen Content */}
        <div className="relative w-full h-full bg-white rounded-[38px] overflow-hidden">
          <div className="absolute inset-0 overflow-y-auto scrollbar-hide">
            {content}
          </div>
        </div>

        {/* Device Label */}
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-center whitespace-nowrap">
          <p className="text-sm font-medium text-gray-700">
            {type === "iphone" && (variant || "iPhone 15 Pro")}
            {type === "android" && (variant || "Samsung Galaxy S24")}
            {type === "tablet" && (variant || "iPad Pro")}
          </p>
        </div>
      </motion.div>

      {/* Shadow Effect */}
      <div 
        className="absolute inset-0 -z-10 blur-2xl opacity-50"
        style={{
          background: "radial-gradient(circle, rgba(0,0,0,0.3) 0%, transparent 70%)",
          transform: "translateY(20px) scale(0.9)",
        }}
      ></div>
    </motion.div>
  );
}
