import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import MessageSection from "./components/MessageSection";
import JourneySection from "./components/JourneySection";
import FinalMessageSection from "./components/FinalMessageSection";

function App() {
  const [count, setCount] = useState(0);
  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };
  return (
    <>
      <HeroSection onScrollDown={scrollToNext} />
      <AboutSection />
      <MessageSection />
      <JourneySection />
      <FinalMessageSection />
    </>
  );
}

export default App;
