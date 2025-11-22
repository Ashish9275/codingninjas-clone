import "./index.css";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CoursesSection from "./components/CoursesSection";
import CompaniesSection from "./components/CompaniesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="pt-20"> {/* FIX: Adds space below fixed navbar */}
      <Navbar />
      <HeroSection />
      <CoursesSection />
      <CompaniesSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}

export default App;
