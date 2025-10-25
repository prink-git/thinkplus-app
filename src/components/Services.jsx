import React from "react";
import { motion } from "framer-motion";
import { services } from "../data";

const Services = () => {
  return (
    <section id="services" className="py-20 px-4 md:px-16">
      <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <motion.div
            key={i}
            className="bg-purple-800 bg-opacity-60 p-6 rounded-xl shadow-lg text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-2">{s.title}</h3>
            <p>{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
