import React from "react";
import { motion } from "framer-motion";
import { testimonials } from "../data";

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 px-4 md:px-16">
      <h2 className="text-4xl font-bold mb-12 text-center">Testimonials</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            className="bg-purple-800 bg-opacity-60 rounded-xl p-6 shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
          >
            <p className="mb-4">"{t.text}"</p>
            <h4 className="font-bold">{t.name}</h4>
            <span>{t.course}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
