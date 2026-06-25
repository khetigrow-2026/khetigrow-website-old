import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
// import Services from "./pages/Services";
// import About from "./pages/About";
// import Contact from "./pages/Contact";
import Loader from "./components/Loader";
import NotFound from './pages/NotFound';
import UnderMaintenance from './pages/UnderMaintenance';
import Product from "./pages/Product";
import ServicesPage from './pages/ServicesPage';
import Contact from './pages/ContactPage';
import About from './pages/AboutPage';
import TermsAndConditions from './pages/Termsandconditions';
import PrivacyPolicy from './pages/Privacypolicy';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let fallbackTimeout;
    let loadHandled = false;

    const handleReady = () => {
      if(!loadHandled) {
        setIsLoading(false);
        loadHandled = true;
        clearTimeout(fallbackTimeout);
      }
    };

    // Listen for full window load (includes images, fonts, etc.)
    window.addEventListener("load", ()=> {
      // simulate slower loading for slow connections
      const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;

      if(connection && connection.effectiveType){
        const slowTypes = ["slow-2g", "2g", "3g"];
        if(slowTypes.includes(connection.effectiveType)){
          // wait extra time for slow network 
          fallbackTimeout = setTimeout(handleReady, 5000);
        } else{
          handleReady(); // fast network
        }
      } else {
        // Unknown network speed, fallback to 3s
        fallbackTimeout = setTimeout(handleReady, 3000);
      }
    });

    // Force fallback if nothing triggers after 8s (failsafe)
    fallbackTimeout = setTimeout(handleReady, 8000);

    return () => clearTimeout(fallbackTimeout);
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Product />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms-conditions" element={<TermsAndConditions />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;