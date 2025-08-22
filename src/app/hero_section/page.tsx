"use client";
import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { motion, useInView } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faStar,
  faHeadphones,
} from "@fortawesome/free-regular-svg-icons";
import {
  faTag,
  faCube,
  faUserGroup,
  faDownload,
  faCartShopping,
  faLayerGroup,
  faSearch,
  faArrowUpFromBracket,
  faBorderAll,
} from "@fortawesome/free-solid-svg-icons";
// pages/_app.js
// Ensure you have global styles imported

const icons = [
  faHeart,
  faStar,
  faHeadphones,
  faTag,
  faCube,
  faUserGroup,
  faDownload,
  faCartShopping,
  faLayerGroup,
  faSearch,
  faArrowUpFromBracket,
  faBorderAll,
];

const iconColors = [
  "#dc2626", // red-400
  "#ca8a04", // yellow-400
  "#4b5563", // green-400
  "#d97706", // blue-400
  "#4f46e5", // purple-400
  "#9333ea", // pink-400
  "#059669", // amber-500
  "#2DD4BF", // teal-400
  "#38BDF8", // sky-400
  "#C084FC", // violet-400
  "#F43F5E", // rose-500
  "#22C55E", // emerald-500
];

// initial positions in PERCENT of container (left%, top%)
const percentPositions = [
  { x: 22, y: 14 }, // top-left cube
  { x: 28, y: 30 }, // left-top tag
  { x: 18, y: 46 }, // left person
  { x: 14, y: 64 }, // left-bottom download
  { x: 20, y: 82 }, // bottom-left heart
  { x: 40, y: 86 }, // bottom-left star
  { x: 52, y: 84 }, // bottom-center headphones
  { x: 72, y: 86 }, // bottom-right stack
  { x: 84, y: 72 }, // right-bottom grid
  { x: 86, y: 50 }, // right search
  { x: 78, y: 28 }, // right-top cart
  { x: 60, y: 12 }, // top-right upload
];

const clusterOffsets = [
  { x: -50, y: -30 },
  { x: -10, y: -44 },
  { x: 30, y: -38 },
  { x: 60, y: -12 },
  { x: -70, y: 6 },
  { x: -20, y: 40 },
  { x: 20, y: 50 },
  { x: 60, y: 30 },
  { x: 40, y: -6 },
  { x: 0, y: -70 },
  { x: -8, y: 70 },
  { x: -40, y: 18 },
];

function Hero() {
  type Position = { x: number; y: number };
  const containerRef = useRef<HTMLDivElement>(null);
  const [positionsPx, setPositionsPx] = useState<Position[]>([]); // pixel positions computed from percent
  const [centerPx, setCenterPx] = useState({ x: 0, y: 0 });
  const [converged, setConverged] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const animatedTextCollection = [
    "Sell For Free,\nPay Only When you Earn",
    "Instant Payouts,\nFull Control, No Limits",
    "Buy Once, Download\nAnytime, Keep Forever",
    "Discover, Buy, and Sell\nDigital Products",
  ];

  const ICON_SIZE = 56;

  // compute pixel positions once mounted and on resize
  const computePositions = () => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;

    const px = percentPositions.map((p) => ({
      x: Math.round((p.x / 100) * w - ICON_SIZE / 2),
      y: Math.round((p.y / 100) * h - ICON_SIZE / 2),
    }));

    setPositionsPx(px);
    setCenterPx({
      x: Math.round(w / 2 - ICON_SIZE / 2),
      y: Math.round(h / 2 - ICON_SIZE / 2),
    });
  };

  useLayoutEffect(() => {
    computePositions();
    // recompute a tiny moment later too (helps when fonts load / layout shifts)
    const t = setTimeout(computePositions, 100);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onResize = () => computePositions();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // trigger convergence on first scroll down
  useEffect(() => {
    const onScroll = () => {
      // small threshold so tiny scroll doesn't trigger: 10px
      if (window.scrollY > 10) {
        setConverged(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isInView) return;

    const currentString = animatedTextCollection[currentIndex];
    const typingSpeed = isDeleting ? 50 : 120;

    const handleTyping = setTimeout(() => {
      if (!isDeleting) {
        // Typing forward
        setDisplayText(currentString.slice(0, displayText.length + 1));
        if (displayText.length + 1 === currentString.length) {
          setTimeout(() => setIsDeleting(true), 5000); // Wait before deleting
        }
      } else {
        // Deleting backward
        setDisplayText(currentString.slice(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % animatedTextCollection.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(handleTyping);
  }, [displayText, isDeleting, currentIndex, isInView]);

  useEffect(() => {
    setDisplayText("");
    setIsDeleting(false);
  }, [currentIndex]);
  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen flex flex-col items-center justify-center bg-black text-white"
    >
      <div className="absolute top-60 left-80 w-72 h-72 bg-red-500 rounded-full blur-[100px] opacity-25"></div>
      <div className="absolute top-100 left-180 w-72 h-72 bg-blue-500 rounded-full blur-[100px] opacity-25"></div>

      {positionsPx.length === icons.length &&
        icons.map((icon, idx) => {
          const init = positionsPx[idx];
          const target = converged
            ? {
                // cluster around center with pre-defined offset
                x: centerPx.x + (clusterOffsets[idx]?.x ?? 0),
                y: centerPx.y + (clusterOffsets[idx]?.y ?? 0),
                scale: 1,
              }
            : {
                x: init.x,
                y: init.y,
                scale: 1,
              };

          return (
            <motion.div
              key={idx}
              className="absolute left-0 top-0 z-0 cursor-grab"
              initial={{ x: init.x, y: init.y, opacity: 1, scale: 0.95 }}
              animate={target}
              transition={{
                duration: 0.9 + idx * 0.05,
                ease: "easeInOut",
              }}
            >
              <motion.div
                className="w-14 h-14 flex items-center justify-center rounded-full bg-white/6 backdrop-blur-md border border-white/6 shadow-inner"
                whileHover={{
                  backgroundColor: "#ffffff", // turn white on hover
                  borderColor: "#ffffff",
                  scale: 1.1, // slight zoom-in on hover
                  transition: { duration: 0.3 },
                }}
              >
                <FontAwesomeIcon
                  icon={icon}
                  fontSize="22"
                  style={{ color: iconColors[idx % iconColors.length] }}
                />
              </motion.div>
            </motion.div>
          );
        })}
      <div className="flex flex-col items-center justify-center z-10 text-center gap-y-9">
        {/* Animated heading */}
        <h1
          ref={ref}
          className="text-3xl sm:text-4xl md:text-5xl font-poppins font-semibold text-[#E6E6E6] text-center z-10 min-h-[140px]"
        >
          {displayText.split("").map((letter, index) => {
            if (letter === "\n") {
              return <br key={index} />;
            }
            return (
              <motion.span
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.05, delay: 0.01 }}
              >
                {letter}
              </motion.span>
            );
          })}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ repeat: Infinity, duration: 0.6 }}
          >
            |
          </motion.span>
        </h1>

        <p className="text-[#A3A3A3] font-poppins text-lg font-medium mb-2">
          Your one-stop digital platform for 3D models and digital
          creations.Join our <br /> community of creators and collectors today.
        </p>
        <div className="relative inline-block">
          <button
            type="button"
            className="relative overflow-hidden bg-transparent border w-3xs border-[#404040] hover:bg-[#262626] rounded-full font-poppins text-[#D4D4D4] font-md text-md px-[24px] py-[14px] text-center mb-2 cursor-pointer"
          >
            Explore all products
            {/* Shimmer inside button */}
            <motion.div
              initial={{ x: "-300%" }} // start completely outside left
              animate={{ x: "300%" }} // move completely outside right
              transition={{
                repeat: Infinity, // infinite loop
                repeatDelay: 4, // pause before repeating
                duration: 3,
                ease: "easeInOut",
              }}
              className="absolute top-0 left-0 h-full w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none"
              style={{ transform: "skewX(-45deg)" }} // forward tilt
            />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
