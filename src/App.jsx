import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import WhatsAppButton from "./components/layout/WhatsAppButton";
import ScrollToTop from "./components/layout/ScrollToTop";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import About from "./pages/About";
import DestinationDetails from "./pages/DestinationDetails";
import Contact from "./pages/Contact";
import Experiences from "./pages/Experiences";
import TravelPlanningPage from "./pages/TravelPlanningPage";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/about" element={<About />} />
        <Route path="/destinations/:slug" element={<DestinationDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/plan-your-trip" element={<TravelPlanningPage />} />
      </Routes>

      <WhatsAppButton />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
