import React from "react";
import { motion } from "framer-motion";
import { blogs } from "../data";

const Blogs = () => {
  return (
    <section id="blogs" className="py-20 px-4 md:px-16">
      <h2 className="text-4xl font-bold mb-12 text-center">Blogs</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {blogs.map((b, i) => (
          <motion.div
            key={i}
            className="bg-purple-800 bg-opacity-60 rounded-xl p-6 shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-2">{b.title}</h3>
            <p>{b.snippet}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Blogs;
