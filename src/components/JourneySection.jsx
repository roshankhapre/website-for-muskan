import { useState, useEffect } from "react";
import {
  Heart,
  Code,
  Rocket,
  Globe,
  Star,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
} from "lucide-react";

export default function JourneySection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showPromise, setShowPromise] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [touchStart, setTouchStart] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const journeySteps = [
    {
      phase: "Beginning",
      title: "Learning Together",
      description:
        "I'll be by your side as you discover the world of coding. We'll start from basics and build amazing things together.",
      icon: "📚",
      color: "from-blue-400 to-cyan-400",
      timeline: "Starting Now",
      emoji: "👩‍💻",
    },
    {
      phase: "Growing",
      title: "Building Dreams",
      description:
        "We'll create projects that matter - maybe an app for your passions, a website for your dreams, something that makes you proud.",
      icon: "🚀",
      color: "from-purple-400 to-pink-400",
      timeline: "Next 6 Months",
      emoji: "💫",
    },
    {
      phase: "Thriving",
      title: "Creating Impact",
      description:
        "Together we'll build something that not just changes our lives, but helps others too. Your kindness combined with technology can change the world.",
      icon: "🌍",
      color: "from-green-400 to-emerald-400",
      timeline: "Within 1 Year",
      emoji: "🌟",
    },
    {
      phase: "Forever",
      title: "Lifetime Partnership",
      description:
        "This isn't just about coding. It's about building a life where we support each other's dreams, grow together, and create a love story written in code and memories.",
      icon: "💝",
      color: "from-rose-400 to-red-400",
      timeline: "Always",
      emoji: "💖",
    },
  ];

  // Auto-rotate with play/pause control
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % journeySteps.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const section = document.getElementById("journey-section");
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Touch handlers for swipe
  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (!touchStart) return;

    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        // Swipe left - next
        setCurrentStep((prev) => (prev + 1) % journeySteps.length);
      } else {
        // Swipe right - previous
        setCurrentStep(
          (prev) => (prev - 1 + journeySteps.length) % journeySteps.length
        );
      }
    }
    setTouchStart(null);
  };

  // Floating elements component
  const FloatingElements = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating Code Elements */}
      {["</>", "{}", "[]", "()", "=>", "++", "CSS", "JS", "React"].map(
        (symbol, i) => (
          <div
            key={i}
            className="absolute text-blue-300/30 font-mono text-sm md:text-lg animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
            }}
          >
            {symbol}
          </div>
        )
      )}

      {/* Floating Hearts */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute text-pink-400/40 animate-float"
          style={{
            right: `${Math.random() * 40}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.7}s`,
            animationDuration: `${5 + Math.random() * 3}s`,
          }}
        >
          {i % 3 === 0 ? "💖" : i % 2 === 0 ? "💕" : "❤️"}
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="journey-section"
      className="min-h-screen py-12 md:py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <FloatingElements />

      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-16 -left-16 w-60 h-60 md:w-80 md:h-80 bg-blue-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-16 -right-16 w-60 h-60 md:w-80 md:h-80 bg-pink-200 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-40 h-40 bg-purple-200 rounded-full blur-3xl opacity-20 animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Enhanced Main Header */}
        <div
          className={`text-center mb-12 md:mb-16 transition-all duration-1000 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl shadow-2xl mb-4 md:mb-6 animate-heartbeat">
            <Code className="text-white" size={32} />
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4 px-2">
            Our Journey Together
          </h1>

          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-4 md:mb-6"></div>

          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto font-light px-4">
            This isn't just a promise. It's a roadmap to building something
            beautiful together.
          </p>

          {/* Mobile Swipe Hint */}
          <div className="md:hidden flex items-center justify-center space-x-2 mt-4 text-gray-500">
            <span className="text-sm">Swipe to explore journey</span>
            <div className="animate-bounce">👉</div>
          </div>
        </div>

        {/* Mobile Journey Carousel */}
        <div className="md:hidden mb-8">
          <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-blue-200">
            {/* Step Indicator */}
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-gray-500">
                {currentStep + 1} of {journeySteps.length}
              </span>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>
            </div>

            {/* Current Step Content */}
            <div className="text-center">
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${journeySteps[currentStep].color} flex items-center justify-center text-white text-2xl shadow-lg mb-4 mx-auto`}
              >
                {journeySteps[currentStep].icon}
              </div>

              <div className="flex justify-center space-x-2 mb-4">
                <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                  {journeySteps[currentStep].phase}
                </span>
                <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  {journeySteps[currentStep].timeline}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {journeySteps[currentStep].title}
              </h3>

              <p className="text-gray-700 leading-relaxed mb-4">
                {journeySteps[currentStep].description}
              </p>

              <div className="text-3xl animate-bounce">
                {journeySteps[currentStep].emoji}
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center space-x-3 mt-6">
              {journeySteps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStep(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentStep
                      ? "bg-blue-500 scale-125"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex justify-between mt-4">
              <button
                onClick={() =>
                  setCurrentStep(
                    (prev) =>
                      (prev - 1 + journeySteps.length) % journeySteps.length
                  )
                }
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() =>
                  setCurrentStep((prev) => (prev + 1) % journeySteps.length)
                }
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Journey Layout */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 md:mb-16">
          {/* Current Step Highlight */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-blue-200 transform transition-all duration-500 hover:scale-105">
            <div
              className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${journeySteps[currentStep].color} flex items-center justify-center text-white text-2xl shadow-lg mb-6 mx-auto`}
            >
              {journeySteps[currentStep].icon}
            </div>

            <div className="text-center mb-4">
              <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium mb-2">
                {journeySteps[currentStep].phase}
              </span>
              <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium ml-2">
                {journeySteps[currentStep].timeline}
              </span>
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-4">
              {journeySteps[currentStep].title}
            </h3>

            <p className="text-gray-700 text-lg leading-relaxed text-center">
              {journeySteps[currentStep].description}
            </p>

            <div className="text-4xl text-center mt-4 animate-bounce">
              {journeySteps[currentStep].emoji}
            </div>
          </div>

          {/* All Steps Overview */}
          <div className="space-y-4">
            {journeySteps.map((step, index) => (
              <div
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`bg-white/70 rounded-2xl p-6 shadow-lg border cursor-pointer transform transition-all duration-300 hover:scale-105 ${
                  index === currentStep
                    ? "border-blue-400 shadow-blue-200"
                    : "border-gray-200 hover:border-purple-300"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-r ${step.color} flex items-center justify-center text-white text-lg shadow-md`}
                  >
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-gray-800">
                        {step.title}
                      </h4>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        {step.timeline}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Learning Path Preview */}
        <div
          className={`bg-white/80 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-2xl border border-purple-200 mb-8 md:mb-12 transform transition-all duration-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="text-center mb-6 md:mb-8">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg mx-auto mb-3 md:mb-4">
              💻
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
              Your Coding Journey with Me
            </h3>
            <p className="text-gray-600 text-sm md:text-base">
              Step by step, at your pace
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
            {[
              {
                skill: "HTML/CSS",
                level: "Beginner",
                emoji: "🎨",
                desc: "Beautiful websites",
                color: "from-blue-100 to-cyan-100",
              },
              {
                skill: "JavaScript",
                level: "Fun Projects",
                emoji: "⚡",
                desc: "Interactive magic",
                color: "from-yellow-100 to-orange-100",
              },
              {
                skill: "React",
                level: "Modern Apps",
                emoji: "🚀",
                desc: "Your own creations",
                color: "from-purple-100 to-pink-100",
              },
            ].map((item, index) => (
              <div
                key={index}
                className={`text-center p-4 md:p-6 bg-gradient-to-br ${item.color} rounded-2xl border border-gray-200 transform transition-all duration-300 hover:scale-105 hover:shadow-lg`}
              >
                <div className="text-3xl md:text-4xl mb-2 md:mb-3">
                  {item.emoji}
                </div>
                <h4 className="font-bold text-gray-800 text-base md:text-lg mb-1">
                  {item.skill}
                </h4>
                <p className="text-gray-600 text-xs md:text-sm mb-2">
                  {item.desc}
                </p>
                <span className="inline-block bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                  {item.level}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Final Commitment */}
        <div className="text-center">
          {!showPromise ? (
            <button
              onClick={() => setShowPromise(true)}
              className="group bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl font-semibold text-base md:text-lg shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden relative transform hover:scale-105 w-full max-w-sm mx-auto"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <span className="relative z-10 flex items-center justify-center space-x-2">
                <Heart size={20} fill="currentColor" />
                <span>See My Commitment</span>
                <Star size={16} className="animate-pulse" />
              </span>
            </button>
          ) : (
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 md:p-8 text-white shadow-2xl transform transition-all duration-500">
              <div className="flex items-center justify-center space-x-3 md:space-x-4 mb-4 md:mb-6">
                <span className="text-2xl md:text-3xl animate-bounce">💝</span>
                <span className="text-2xl md:text-3xl animate-pulse">✨</span>
                <span className="text-2xl md:text-3xl animate-bounce">🌷</span>
              </div>

              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">
                My Sacred Promise to You
              </h3>

              <div className="space-y-3 md:space-y-4 text-base md:text-lg leading-relaxed mb-4 md:mb-6">
                <p>
                  <strong>Muskan, I promise you this:</strong>
                </p>

                <div className="bg-white/20 rounded-xl p-3 md:p-4 transform hover:scale-105 transition-transform duration-300">
                  <p className="font-semibold text-sm md:text-base">
                    "I will never just be your teacher. I will be your partner
                    in learning, your cheerleader in struggles, and your biggest
                    fan in success."
                  </p>
                </div>

                <p>
                  We'll learn together, fail together, and succeed together.
                  Every bug we fix, every feature we build - it will be our
                  story.
                </p>

                <p>
                  And beyond the code, I promise to build a life with you where
                  you feel supported, cherished, and inspired.
                </p>
              </div>

              {/* Interactive Commitment */}
              <div className="bg-white/20 rounded-2xl p-4 md:p-6 mt-4 md:mt-6">
                <h4 className="text-lg md:text-xl font-bold mb-3 md:mb-4 text-center">
                  Our First Project Together
                </h4>
                <div className="flex flex-wrap justify-center gap-2 text-xs md:text-sm">
                  <span className="bg-white/30 px-2 md:px-3 py-1 rounded-full">
                    💻 Portfolio Website
                  </span>
                  <span className="bg-white/30 px-2 md:px-3 py-1 rounded-full">
                    🎨 Your Design
                  </span>
                  <span className="bg-white/30 px-2 md:px-3 py-1 rounded-full">
                    🚀 Deploy Live
                  </span>
                </div>
                <p className="text-center mt-2 md:mt-3 opacity-90 text-sm">
                  Let's build something that makes you proud
                </p>
              </div>

              {/* Final Call to Action */}
              <button
                onClick={() => setShowPromise(false)}
                className="w-full mt-4 md:mt-6 bg-white text-purple-600 py-3 md:py-4 rounded-xl font-bold text-base md:text-lg hover:scale-105 transition-transform duration-300 shadow-lg transform hover:shadow-xl"
              >
                Let's Start Building Together 🚀
              </button>
            </div>
          )}
        </div>

        {/* Mobile Floating Element */}
        <div className="fixed bottom-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-3 shadow-lg border border-purple-200 md:hidden animate-bounce">
          <div className="flex items-center space-x-2 text-purple-600">
            <Rocket size={16} />
            <span className="text-xs font-medium">Built for you</span>
          </div>
        </div>

        {/* Desktop Floating Element */}
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
        @keyframes heartbeat {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-heartbeat {
          animation: heartbeat 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
