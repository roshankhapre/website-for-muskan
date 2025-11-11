import { useState, useEffect } from "react";
import {
  Heart,
  Lock,
  Unlock,
  Star,
  Sparkles,
  MessageCircle,
} from "lucide-react";

export default function MessageSection() {
  const [currentMessage, setCurrentMessage] = useState(0);
  const [showSecret, setShowSecret] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [touchStart, setTouchStart] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const messages = [
    {
      title: "What I See in You",
      content:
        "When I look at you, Muskan, I don't just see a beautiful person. I see kindness that heals, strength that inspires, and a soul that makes this world better just by being in it.",
      emoji: "👁️",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "How You Make Me Feel",
      content:
        "With you, I feel like I've found my calm after a lifetime of storms. Your presence is like coming home to a place I never knew existed.",
      emoji: "💫",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "My Promise to You",
      content:
        "I promise to always respect you, to listen to you, to support your dreams as if they were my own. I promise to be your safe space.",
      emoji: "🤝",
      color: "from-green-500 to-teal-500",
    },
    {
      title: "Your Magic",
      content:
        "You have this incredible light within you that touches everyone around you. It's the most beautiful thing I've ever witnessed.",
      emoji: "✨",
      color: "from-yellow-500 to-orange-500",
    },
  ];

  // Auto-rotate messages
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Typewriter effect for secret message
  useEffect(() => {
    if (showSecret) {
      setIsTyping(true);
      const finalText =
        "Muskan, no matter what happens, no matter where life takes us, I want you to know this one truth: You are worth waiting for. You are worth fighting for. You are worth every risk, every fear, every moment of uncertainty.";

      let currentIndex = 0;
      const typingInterval = setInterval(() => {
        if (currentIndex <= finalText.length) {
          setTypedText(finalText.slice(0, currentIndex));
          currentIndex++;
        } else {
          setIsTyping(false);
          clearInterval(typingInterval);
        }
      }, 30);

      return () => clearInterval(typingInterval);
    }
  }, [showSecret]);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById("message-section");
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
      // Minimum swipe distance
      if (diff > 0) {
        // Swipe left - next message
        setCurrentMessage((prev) => (prev + 1) % messages.length);
      } else {
        // Swipe right - previous message
        setCurrentMessage(
          (prev) => (prev - 1 + messages.length) % messages.length
        );
      }
    }
    setTouchStart(null);
  };

  // Floating hearts effect
  const FloatingHearts = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute text-pink-400/60 animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.8}s`,
            animationDuration: `${4 + Math.random() * 4}s`,
          }}
        >
          {i % 3 === 0 ? "💖" : i % 2 === 0 ? "💕" : "❤️"}
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="message-section"
      className="min-h-screen py-12 md:py-20 bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 relative overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <FloatingHearts />

      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-16 w-48 h-48 bg-pink-200 rounded-full blur-3xl opacity-40 animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-16 w-48 h-48 bg-purple-200 rounded-full blur-3xl opacity-40 animate-pulse delay-1000"></div>
        <div className="absolute top-3/4 left-1/3 w-32 h-32 bg-rose-200 rounded-full blur-3xl opacity-30 animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        {/* Enhanced Main Header */}
        <div
          className={`text-center mb-12 md:mb-16 transition-all duration-1000 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-gradient-to-r from-rose-500 to-pink-500 rounded-3xl shadow-2xl mb-4 md:mb-6 animate-heartbeat">
            <MessageCircle className="text-white" size={32} />
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent mb-4">
            My Heart's Truth
          </h1>

          <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-pink-500 mx-auto rounded-full mb-4 md:mb-6"></div>

          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto font-light px-4">
            These aren't just words. This is my soul speaking to yours.
          </p>

          {/* Swipe hint for mobile */}
          <div className="md:hidden flex items-center justify-center space-x-2 mt-4 text-gray-500">
            <span className="text-sm">Swipe to explore messages</span>
            <div className="animate-bounce">👉</div>
          </div>
        </div>

        {/* Enhanced Rotating Messages with Swipe Support */}
        <div className="relative h-72 md:h-80 mb-12 md:mb-16">
          <div
            className={`bg-gradient-to-br ${messages[currentMessage].color} rounded-3xl p-6 md:p-8 text-white shadow-2xl h-full flex flex-col justify-center transform transition-all duration-500 hover:scale-105 border-2 border-white/20`}
          >
            <div className="text-4xl md:text-6xl mb-4 text-center animate-bounce">
              {messages[currentMessage].emoji}
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-center mb-4">
              {messages[currentMessage].title}
            </h3>
            <p className="text-base md:text-lg leading-relaxed text-center font-light px-2">
              {messages[currentMessage].content}
            </p>
          </div>

          {/* Enhanced Message Navigation */}
          <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 flex space-x-3">
            {messages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentMessage(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentMessage
                    ? "bg-rose-500 scale-125 shadow-lg"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Enhanced Heartfelt Letter */}
        <div
          className={`bg-white/90 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-2xl border border-rose-200 mb-8 md:mb-12 transform transition-all duration-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-3 animate-pulse">
              <Lock className="text-rose-600" size={20} />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
              My Vulnerable Truth
            </h3>
            <p className="text-gray-600 text-sm md:text-base">
              What I'm too scared to say out loud
            </p>
          </div>

          <div className="space-y-4 md:space-y-6 text-gray-700 text-base md:text-lg leading-relaxed">
            <p>
              <strong className="text-rose-600">Muskan,</strong> I'm writing
              this with my heart in my hands, completely vulnerable and honest.
            </p>

            <p>
              The truth is, I've never met anyone who makes me feel the way you
              do. It's not just attraction - it's a deep, soul-level recognition
              that you're someone special. Someone worth changing for, worth
              becoming better for.
            </p>

            <p>
              I know I might not be perfect. I have flaws, I make mistakes. But
              what I can promise you is this:
              <span className="text-rose-600 font-semibold">
                {" "}
                I will love you with every part of my being.
              </span>
              I will cherish you, respect you, and spend every day making sure
              you never doubt how incredible you are.
            </p>

            <div className="bg-rose-50 rounded-2xl p-4 md:p-6 border border-rose-200 mt-6 transform transition-all duration-300 hover:scale-105">
              <p className="text-rose-700 text-center font-semibold text-base md:text-lg italic">
                "I'm not asking you to complete me. I'm asking you to let me
                walk beside you while we both become the best versions of
                ourselves."
              </p>
            </div>
          </div>
        </div>

        {/* Enhanced Secret Final Message */}
        <div className="text-center">
          {!showSecret ? (
            <button
              onClick={() => setShowSecret(true)}
              className="group bg-gradient-to-r from-rose-500 to-pink-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl font-semibold text-base md:text-lg shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden relative transform hover:scale-105 w-full max-w-sm mx-auto"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <span className="relative z-10 flex items-center justify-center space-x-2">
                <Unlock size={20} />
                <span>Read My Final Truth</span>
                <Sparkles size={16} className="animate-pulse" />
              </span>
            </button>
          ) : (
            <div
              className={`bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl p-6 md:p-8 text-white shadow-2xl transform transition-all duration-500 ${
                showSecret ? "animate-pulse" : ""
              }`}
            >
              <div className="flex items-center justify-center space-x-3 md:space-x-4 mb-4">
                <Star className="animate-spin" size={24} fill="currentColor" />
                <Heart
                  className="animate-bounce"
                  size={24}
                  fill="currentColor"
                />
                <Sparkles className="animate-pulse" size={24} />
              </div>

              <h3 className="text-xl md:text-2xl font-bold mb-4">
                My Forever Promise
              </h3>

              <div className="text-base md:text-lg leading-relaxed mb-4 opacity-95 min-h-24 md:min-h-28 flex items-center justify-center">
                {isTyping ? (
                  <span className="text-center">
                    {typedText}
                    <span className="animate-pulse">|</span>
                  </span>
                ) : (
                  <span>{typedText}</span>
                )}
              </div>

              {!isTyping && (
                <>
                  <p className="text-lg md:text-xl leading-relaxed font-semibold mb-4 md:mb-6 bg-white/20 rounded-xl p-4 transform hover:scale-105 transition-transform duration-300">
                    "You are worth waiting for. You are worth fighting for. You
                    are worth every risk, every fear, every moment of
                    uncertainty."
                  </p>

                  <p className="text-base leading-relaxed opacity-95 mb-6">
                    If you choose to walk away, I'll understand. But I'll always
                    be here, hoping you find the happiness you deserve.
                  </p>

                  {/* Final Signature */}
                  <div className="mt-6 pt-6 border-t border-white/30">
                    <p className="text-base opacity-90">
                      With all the love my heart can hold,
                    </p>
                    <p className="text-lg md:text-xl font-semibold mt-1">
                      Forever Yours
                    </p>
                    <div className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-full mt-3 animate-pulse">
                      <Heart size={20} fill="currentColor" />
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Mobile Floating Element */}
        <div className="fixed bottom-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-3 shadow-lg border border-rose-200 md:hidden animate-bounce">
          <div className="flex items-center space-x-2 text-rose-600">
            <Heart size={16} fill="currentColor" />
            <span className="text-xs font-medium">Every word is true</span>
          </div>
        </div>

        {/* Desktop Floating Element */}
        <div className="fixed bottom-8 right-8 bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-rose-200 hidden md:block animate-bounce">
          <div className="flex items-center space-x-2 text-rose-600">
            <Star size={16} fill="currentColor" />
            <span className="text-sm font-medium">
              Every word comes from my heart
            </span>
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(10deg);
          }
        }
        @keyframes heartbeat {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-heartbeat {
          animation: heartbeat 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
