import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-black/30 backdrop-blur-md fixed top-0 w-full z-50">
      <h1 className="text-2xl font-bold">ThinkPlus</h1>

      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-6">
        <a href="#home" className="hover:text-pink-300 transition">Home</a>
        <a href="#services" className="hover:text-pink-300 transition">Services</a>
        <a href="#blogs" className="hover:text-pink-300 transition">Blogs</a>
        <a href="#testimonials" className="hover:text-pink-300 transition">Testimonials</a>
        <a href="#contact" className="button">Join Now</a>
      </div>

      {/* Mobile Toggle */}
      <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
        ☰
      </button>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-full left-0 right-0 bg-black/80 p-4 flex flex-col gap-4 text-center md:hidden">
          <a href="#home" onClick={() => setOpen(false)}>Home</a>
          <a href="#services" onClick={() => setOpen(false)}>Services</a>
          <a href="#blogs" onClick={() => setOpen(false)}>Blogs</a>
          <a href="#testimonials" onClick={() => setOpen(false)}>Testimonials</a>
          <a href="#contact" className="button mx-auto" onClick={() => setOpen(false)}>Join Now</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
