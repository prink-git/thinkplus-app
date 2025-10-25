import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";  // Added for navigation

const Hero = () => (
  <section
    id="home"
    className="min-h-screen flex flex-col justify-center items-center text-center px-6"
  >
    <motion.h1
      className="text-5xl font-bold mb-4"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      Welcome to <span className="text-pink-300">ThinkPlus Education</span>
    </motion.h1>
    <motion.p
      className="max-w-2xl text-lg text-white/80 mb-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      Crack CAT, IPMAT, CLAT, and more — the ThinkPlus way. Built by IIM grads for future IIM grads.
    </motion.p>
    
    {/* Button linking to the /courses page */}
    <Link to="/courses">
      <motion.button whileHover={{ scale: 1.05 }} className="button">
        Explore Courses
      </motion.button>
    </Link>
  </section>
);

export default Hero;
