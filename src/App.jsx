import HeroSection from "./components/hero/HeroSection";
import Services from "./components/ServicesShowcase/Services";
import Expertise from "./components/Expertise";
import "./App.css";

export default function App() {
  return (
    <>
      <HeroSection />
      <Services />
      <Expertise />
      <div className="intro">Next section</div>
    </>
  );
}