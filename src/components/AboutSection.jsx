import { motion } from "framer-motion";
import { Heart, Star, Sparkles, Quote, Music2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function AboutSection() {
  const [visibleHearts, setVisibleHearts] = useState([]);
  const [currentQuality, setCurrentQuality] = useState(0);
  const audioRef = useRef(null);

  // Create enhanced floating elements
  useEffect(() => {
    const elements = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 5 + Math.random() * 6,
      type: i % 4 === 0 ? "star" : i % 3 === 0 ? "sparkle" : "heart",
      size: 16 + Math.random() * 20,
    }));
    setVisibleHearts(elements);
  }, []);

  // Auto-rotate qualities for mobile
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuality((prev) => (prev + 1) % qualities.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const qualities = [
    {
      icon: "💫",
      text: "Your pure heart that sees the good in everyone",
      color: "from-blue-400 to-cyan-400",
    },
    {
      icon: "🌷",
      text: "The way you make ordinary moments feel magical",
      color: "from-pink-400 to-rose-400",
    },
    {
      icon: "🌟",
      text: "Your strength that inspires everyone around you",
      color: "from-yellow-400 to-orange-400",
    },
    {
      icon: "🕊️",
      text: "The peace you bring just by being yourself",
      color: "from-purple-400 to-indigo-400",
    },
    {
      icon: "🌈",
      text: "Your colorful personality that brightens every day",
      color: "from-green-400 to-teal-400",
    },
    {
      icon: "🎀",
      text: "The gentle way you care about others",
      color: "from-rose-400 to-pink-400",
    },
  ];

  const playRomanticSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current
        .play()
        .catch((e) => console.log("Audio play failed:", e));
    }
  };

  const FloatingElements = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {visibleHearts.map((element) => (
        <motion.div
          key={element.id}
          className={`absolute ${
            element.type === "star"
              ? "text-yellow-400/50"
              : element.type === "sparkle"
              ? "text-blue-300/40"
              : "text-pink-400/50"
          }`}
          initial={{
            y: "110vh",
            x: element.left + "vw",
            opacity: 0,
            rotate: Math.random() * 360,
          }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.8, 0],
            scale: [0.3, 1, 0.3],
            rotate: element.type === "heart" ? [0, 180, 360] : [0, 360],
          }}
          transition={{
            duration: element.duration,
            repeat: Infinity,
            delay: element.delay,
            ease: "easeOut",
          }}
        >
          {element.type === "star" ? (
            <Star size={element.size} fill="currentColor" />
          ) : element.type === "sparkle" ? (
            <Sparkles size={element.size} />
          ) : (
            <Heart size={element.size} fill="currentColor" />
          )}
        </motion.div>
      ))}
    </div>
  );

  return (
    <section className="min-h-screen py-12 md:py-20 bg-gradient-to-br from-rose-100 via-pink-50 to-purple-50 relative overflow-hidden">
      {/* Hidden audio element */}
      <audio ref={audioRef} preload="none">
        <source
          src="https://assets.codepen.io/1468070/creativeminds.mp3"
          type="audio/mpeg"
        />
      </audio>

      {/* Music Control */}
      <div className="fixed top-4 right-4 z-50">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={playRomanticSound}
          className="p-3 rounded-full bg-white/50 backdrop-blur-sm border border-pink-200 text-pink-600 shadow-lg"
        >
          <Music2 size={20} />
        </motion.button>
      </div>

      <FloatingElements />

      {/* Enhanced Gradient Orbs */}
      <div className="absolute top-1/4 -left-20 w-60 h-60 bg-pink-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-60 h-60 bg-purple-300 rounded-full blur-3xl opacity-20 animate-pulse delay-1000"></div>
      <div className="absolute top-3/4 left-1/2 transform -translate-x-1/2 w-80 h-80 bg-rose-200 rounded-full blur-3xl opacity-15 animate-pulse delay-500"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        {/* Enhanced Main Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0],
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl shadow-2xl mb-4 md:mb-6 cursor-pointer"
            onClick={playRomanticSound}
          >
            <Sparkles className="text-white" size={28} />
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Why You're Incredible
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-rose-500 mx-auto rounded-full mb-4 md:mb-6"></div>

          <p className="text-lg md:text-xl max-w-2xl mx-auto font-light text-gray-600">
            This isn't flattery — it's what I genuinely see in you
          </p>
        </motion.div>

        {/* Enhanced Love Letter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-12 shadow-2xl border border-pink-200 mb-8 md:mb-12"
        >
          <div className="flex items-start space-x-3 md:space-x-4 mb-6">
            <Quote className="flex-shrink-0 mt-1 text-pink-400" size={20} />
            <div>
              <p className="text-xl md:text-3xl leading-relaxed text-gray-800 font-light italic mb-6">
                "Muskan, from the moment we reconnected, I saw something in you
                that's become increasingly rare in this world..."
              </p>

              <p className="text-base md:text-xl leading-relaxed text-gray-700 mb-6">
                I see a person with a{" "}
                <span className="text-pink-600 font-semibold">
                  heart so pure
                </span>{" "}
                it reminds me what true goodness looks like. Someone who carries
                herself with grace, speaks with kindness, and touches lives
                without even trying.
              </p>

              <p className="text-base md:text-xl leading-relaxed text-gray-700 mb-6">
                You have this incredible ability to make people feel{" "}
                <span className="text-rose-600 font-semibold">
                  seen and valued
                </span>
                . In a world where everyone's rushing, you take moments to truly
                connect. That's not just special — that's extraordinary.
              </p>

              <p className="text-base md:text-xl leading-relaxed text-gray-700">
                And your smile? It's not just beautiful — it's{" "}
                <span className="text-purple-600 font-semibold">healing</span>.
                It has this power to brighten the darkest days and make
                everything feel possible again.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Mobile-optimized Qualities Carousel */}
        <div className="md:hidden mb-8">
          <motion.div
            key={currentQuality}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className={`bg-gradient-to-br ${qualities[currentQuality].color} rounded-2xl p-6 shadow-lg border border-pink-100`}
          >
            <div className="flex items-center space-x-4">
              <span className="text-4xl">{qualities[currentQuality].icon}</span>
              <p className="text-lg font-medium text-white">
                {qualities[currentQuality].text}
              </p>
            </div>
          </motion.div>

          {/* Carousel Indicators */}
          <div className="flex justify-center space-x-2 mt-4">
            {qualities.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuality(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentQuality === index ? "bg-pink-500 w-6" : "bg-pink-200"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Qualities Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
        >
          {qualities.map((quality, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.2, duration: 0.8 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`bg-gradient-to-br ${quality.color} rounded-2xl p-6 shadow-lg border border-pink-100 hover:shadow-xl transition-all duration-300`}
            >
              <div className="flex items-center space-x-4">
                <span className="text-3xl">{quality.icon}</span>
                <p className="text-lg font-light text-white">{quality.text}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Final Emotional Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl p-6 md:p-8 shadow-2xl text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              The Truth Is...
            </h3>
            <p className="text-base md:text-xl leading-relaxed opacity-95 mb-4">
              I'm not trying to impress you with pretty words. I'm trying to
              show you what I genuinely see when I look at you — someone worth
              cherishing, protecting, and building beautiful memories with.
            </p>
            <p className="text-base md:text-xl leading-relaxed opacity-95 font-light">
              You're not just special, Muskan. You're the kind of person people
              spend their whole lives hoping to find.
            </p>

            {/* Signature */}
            <div className="mt-6 pt-6 border-t border-white/30">
              <p className="text-lg opacity-90">With all my heart,</p>
              <p className="text-xl font-semibold mt-1">Always Yours</p>
            </div>
          </div>
        </motion.div>

        {/* Interactive Floating CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-center mt-8 md:mt-12"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center space-x-2 cursor-pointer"
            onClick={playRomanticSound}
          >
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart size={20} className="text-pink-500" fill="currentColor" />
            </motion.div>
            <span className="text-sm text-gray-600">
              Tap anywhere for romantic surprises
            </span>
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
            >
              <Heart size={20} className="text-pink-500" fill="currentColor" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
