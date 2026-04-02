import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Programs } from "./pages/Programs";
import { Pricing } from "./pages/Pricing";
import { Testimonials } from "./pages/Testimonials";
import { FreeTrial } from "./pages/FreeTrial";
import { ScrollToTop } from "./components/ScrollToTop";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/results" element={<Testimonials />} />
            <Route path="/free-trial" element={<FreeTrial />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
