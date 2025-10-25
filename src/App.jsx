import React from "react";
import Navbar from "./components/Navbar";
import Services from "./components/Services";
import Blogs from "./components/Blogs";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import Pomodoro from "./components/Pomodoro";
import { motion } from "framer-motion";

const App = () => {
  return (
    <div className="relative min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <motion.section
        id="home"
        className="flex flex-col justify-center items-center h-screen text-center px-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-6xl font-bold mb-4">Welcome to ThinkPlus</h1>
        <p className="text-lg max-w-xl">
          Empowering students with smart, structured, and success-driven preparation for IPMAT, CLAT, and CAT.
        </p>
        <a href="#services" className="button mt-8">
          Get Started
        </a>
      </motion.section>

      {/* Other Sections */}
      <Services />
      <Blogs />
      <Testimonials />
      <Footer />

      {/* Floating Components */}
      <Chatbot />
      <Pomodoro />
    </div>
  );
};

export default App;
