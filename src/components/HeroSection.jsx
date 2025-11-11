import { motion } from "framer-motion";
import { Heart, Sparkles, ChevronDown, Star, Music } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

export default function HeroSection({ onScrollDown }) {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showSecretMessage, setShowSecretMessage] = useState(false);
  const audioRef = useRef(null);

  const typingText = "Hey Muskan 💖";
  const secretMessages = [
    "I stayed up all night coding this just for you 🌙",
    "Your smile was my inspiration for this website ✨",
    "I know we just met, but you've already made quite an impression 🌟",
    "Hope this makes you smile as much as you've made me smile 😊",
  ];

  // Enhanced floating hearts with more variety
  const FloatingHearts = () => {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{
              scale: 0,
              opacity: 0,
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
              y: [Math.random() * 100, Math.random() * -200],
              x: [0, Math.random() * 100 - 50],
              rotate: [0, 180],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          >
            {i % 4 === 0 ? (
              <Star size={16} className="text-yellow-400 fill-current" />
            ) : i % 3 === 0 ? (
              <Sparkles size={14} className="text-blue-300" />
            ) : (
              <Heart
                size={18}
                className={
                  i % 2 === 0
                    ? "text-pink-400 fill-current"
                    : "text-rose-400 fill-current"
                }
              />
            )}
          </motion.div>
        ))}
      </div>
    );
  };

  // Interactive heart rain effect
  const HeartRain = () => {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-400"
            initial={{
              y: -50,
              x: Math.random() * window.innerWidth,
              scale: 0,
            }}
            animate={{
              y: window.innerHeight + 100,
              scale: [0, 1, 0.8, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeIn",
            }}
          >
            <Heart size={24} fill="currentColor" />
          </motion.div>
        ))}
      </div>
    );
  };

  // Typewriter effect with enhanced timing
  useEffect(() => {
    if (currentIndex < typingText.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + typingText[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 120);
      return () => clearTimeout(timeout);
    } else {
      // Show secret message after typing completes
      setTimeout(() => {
        setShowSecretMessage(true);
      }, 1000);
    }
  }, [currentIndex, typingText]);

  // Background music toggle (optional - careful with autoplay)
  const toggleMusic = () => {
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current
          .play()
          .catch((e) => console.log("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  };

  return (
    <section className="relative flex flex-col items-center justify-center text-center h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-purple-100 overflow-hidden">
      {/* Hidden audio for background music */}
      <audio ref={audioRef} loop preload="none">
        <source
          src="https://assets.codepen.io/1468070/creativeminds.mp3"
          type="audio/mpeg"
        />
      </audio>

      {/* Background Elements */}
      <FloatingHearts />
      <HeartRain />

      {/* Enhanced Animated Gradient Orbs */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-pink-300 to-rose-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-300 to-pink-400 rounded-full blur-3xl opacity-20 animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-yellow-200 to-pink-200 rounded-full blur-3xl opacity-10 animate-pulse delay-500"></div>

      {/* Music Toggle Button */}
      <motion.button
        onClick={toggleMusic}
        className="absolute top-6 right-6 z-20 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Music size={20} className="text-pink-600" />
      </motion.button>

      {/* Main Content */}
      <div className="relative z-10 px-4 max-w-4xl mx-auto">
        {/* Enhanced Sparkle Icon with more animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, type: "spring" }}
          className="flex justify-center mb-8"
        >
          <div className="relative">
            <motion.div
              animate={{
                rotate: 360,
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear",
                scale: { duration: 2, repeat: Infinity },
              }}
              className="w-24 h-24 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-2xl"
            >
              <Sparkles className="text-white" size={36} />
            </motion.div>
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -inset-6 bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl blur-xl opacity-50"
            ></motion.div>
          </div>
        </motion.div>

        {/* Enhanced Main Heading */}
        <div className="mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 bg-clip-text text-transparent mb-6 min-h-[100px] flex items-center justify-center"
          >
            {displayText}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="ml-1"
            >
              |
            </motion.span>
          </motion.h1>

          {/* Secret Message that appears after typing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={showSecretMessage ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-light bg-white/50 backdrop-blur-sm p-4 rounded-2xl shadow-sm">
              {
                secretMessages[
                  Math.floor(Math.random() * secretMessages.length)
                ]
              }
            </p>
          </motion.div>

          {/* Enhanced Subtitle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            <p className="text-xl md:text-2xl lg:text-3xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-light">
              This isn't just a website... it's a{" "}
              <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent font-semibold">
                digital heartbeat
              </span>{" "}
              created just for you 🌸
            </p>
          </motion.div>
        </div>

        {/* Enhanced Animated Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="flex justify-center space-x-8 md:space-x-12 mb-10 text-sm md:text-base text-gray-600"
        >
          {[
            { value: "100%", label: "Made with Love", color: "text-pink-600" },
            { value: "∞", label: "Potential Smiles", color: "text-rose-600" },

            { value: "1", label: "Special You", color: "text-blue-600" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div
                className={`text-2xl md:text-3xl font-bold ${stat.color} mb-1`}
              >
                {stat.value}
              </div>
              <div className="text-xs md:text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced CTA Button */}
        <motion.button
          onClick={onScrollDown}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 25px 50px rgba(236, 72, 153, 0.4)",
          }}
          whileTap={{ scale: 0.95 }}
          className="group relative bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 text-white px-10 py-5 rounded-2xl font-semibold text-lg md:text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden"
        >
          {/* Enhanced shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

          {/* Particle effect on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white rounded-full"
                initial={{ scale: 0, x: "50%", y: "50%" }}
                whileHover={{
                  scale: [0, 1, 0],
                  x: Math.random() * 100 - 50 + "%",
                  y: Math.random() * 100 - 50 + "%",
                }}
                transition={{ duration: 0.8 }}
              />
            ))}
          </div>

          <span className="relative z-10 flex items-center justify-center space-x-3 ">
            <span>Discover Your Magic</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronDown size={24} />
            </motion.div>
          </span>
        </motion.button>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-gray-600 text-center cursor-pointer"
          onClick={onScrollDown}
        >
          <div className="text-sm mb-2 font-medium">
            Scroll to explore more magic
          </div>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown size={24} />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Interactive floating message */}
    </section>
  );
}
``;
