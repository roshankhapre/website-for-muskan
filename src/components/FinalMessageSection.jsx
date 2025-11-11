import { useState, useEffect } from "react";

export default function FinalMessageSection() {
  const [currentStage, setCurrentStage] = useState(0);
  const [herResponse, setHerResponse] = useState("");
  const [showResponseBox, setShowResponseBox] = useState(false);
  const [messages, setMessages] = useState([]);

  const conversationStages = [
    {
      from: "me",
      message: "Muskan, there's something I need to tell you...",
      delay: 1500,
    },
    {
      from: "me",
      message: "These past days talking with you have been different. Special.",
      delay: 2000,
    },
    {
      from: "me",
      message:
        "I know we've just reconnected, but I feel like I've found something real.",
      delay: 2500,
    },
    {
      from: "me",
      message:
        "You have this amazing way of making everything feel... lighter. Better.",
      delay: 3000,
    },
    {
      from: "me",
      message:
        "When you smile, it's not just beautiful - it feels like coming home.",
      delay: 3500,
    },
    {
      from: "me",
      message:
        "I see how kind you are, how you care about people. That's rare.",
      delay: 3000,
    },
    {
      from: "me",
      message: "And your strength... you have no idea how inspiring you are.",
      delay: 3500,
    },
    {
      from: "me",
      message:
        "I built this website not to impress you, but because words alone couldn't express what I feel.",
      delay: 4000,
    },
    {
      from: "me",
      message:
        "Every animation, every color, every line of code... it's all how my heart feels when I think of you.",
      delay: 4500,
    },
    {
      from: "me",
      message: "The truth is... I'm falling for you, Muskan.",
      delay: 3000,
    },
    {
      from: "me",
      message:
        "Not because I have to, but because when I'm with you, everything just... makes sense.",
      delay: 3500,
    },
    {
      from: "me",
      message:
        "You make me want to be better. To be the man who deserves a woman like you.",
      delay: 4000,
    },
    {
      from: "me",
      message:
        "I know this might seem fast, but when you find something real, you just know.",
      delay: 3500,
    },
    {
      from: "me",
      message:
        "So I'm laying my heart on the line here, completely vulnerable...",
      delay: 3000,
    },
    {
      from: "me",
      message:
        "Because you're worth every risk, every fear, every moment of uncertainty.",
      delay: 4000,
    },
    {
      from: "me",
      message: "What do you feel when you read this? Be honest with me...",
      delay: 3000,
    },
  ];

  // Simulate typing effect for messages
  useEffect(() => {
    if (currentStage < conversationStages.length) {
      const stage = conversationStages[currentStage];

      const timer = setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            from: stage.from,
            text: stage.message,
            timestamp: new Date(),
          },
        ]);

        setCurrentStage((prev) => prev + 1);

        // Show response box after last message
        if (currentStage === conversationStages.length - 2) {
          setTimeout(() => setShowResponseBox(true), 2000);
        }
      }, stage.delay);

      return () => clearTimeout(timer);
    }
  }, [currentStage]);

  const handleSendResponse = () => {
    if (herResponse.trim()) {
      setMessages((prev) => [
        ...prev,
        {
          from: "her",
          text: herResponse,
          timestamp: new Date(),
        },
      ]);
      setHerResponse("");
      setShowResponseBox(false);

      // Show final message after her response
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            from: "me",
            text: "Thank you for being honest with me. Whatever you feel, I respect it completely. You sharing your heart means everything to me.",
            timestamp: new Date(),
          },
        ]);

        // One final heartfelt message
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              from: "me",
              text: "Just know this - no matter what happens, I'll always be grateful I met you. You've already changed my life.",
              timestamp: new Date(),
            },
          ]);
        }, 3000);
      }, 2000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendResponse();
    }
  };

  return (
    <section className="min-h-screen py-8 bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 relative overflow-hidden">
      {/* Gentle Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Soft floating elements */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-200 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 1.5}s`,
              animationDuration: `${10 + i * 2}s`,
            }}
          >
            {i % 4 === 0
              ? "💖"
              : i % 3 === 0
              ? "💫"
              : i % 2 === 0
              ? "🌸"
              : "🌟"}
          </div>
        ))}

        {/* Soft glow */}
        <div className="absolute top-1/4 -left-20 w-60 h-60 bg-pink-200 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-1/4 -right-20 w-60 h-60 bg-purple-200 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 min-h-screen flex flex-col justify-center">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r from-pink-400 to-rose-400 rounded-2xl shadow-lg mb-3">
            <span className="text-xl text-white">💝</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">
            My Heart to Yours
          </h1>
          <p className="text-gray-600 text-sm">
            Being completely real with you
          </p>
        </div>

        {/* Conversation Container */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-pink-100 mb-4 h-80 overflow-y-auto">
          <div className="space-y-3">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.from === "me" ? "justify-start" : "justify-end"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 ${
                    msg.from === "me"
                      ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-bl-sm"
                      : "bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-br-sm"
                  } shadow-sm`}
                >
                  <p className="leading-relaxed text-sm md:text-base">
                    {msg.text}
                  </p>
                  <div
                    className={`text-xs opacity-70 mt-1 ${
                      msg.from === "me" ? "text-pink-100" : "text-purple-100"
                    }`}
                  >
                    {msg.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {currentStage < conversationStages.length && (
              <div className="flex justify-start">
                <div className="bg-gray-200 rounded-2xl rounded-bl-sm p-3">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></div>
                    <div
                      className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Response Box */}

        {/* Progress */}
        <div className="text-center mt-4">
          <div className="inline-flex items-center space-x-2 bg-white/50 backdrop-blur-sm rounded-full px-3 py-1 border border-pink-200">
            <div className="flex space-x-1">
              {[1, 2, 3, 4].map((dot) => (
                <div
                  key={dot}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                    currentStage >= dot * 4 ? "bg-pink-500" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-600">
              Sharing my heart with you...
            </span>
          </div>
        </div>

        {/* Gentle Reminder */}
        <div className="text-center mt-6 opacity-70">
          <p className="text-gray-500 text-xs">
            This moment is just between us - safe and real
          </p>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-8px) rotate(3deg);
          }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
