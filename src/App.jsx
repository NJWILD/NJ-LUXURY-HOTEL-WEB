import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import Rooms from "./pages/rooms";
import Gallery from "./pages/gallery";
import Facilities from "./pages/facilities";
import Pricing from "./pages/pricing";
import Services from "./pages/services";
import Blog from "./pages/blog";
import ScrollToTop from "./component/scrolltotop";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/service" element={<Services />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
    </Router>
  );
}

export default App;
