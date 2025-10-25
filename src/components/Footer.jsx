import React from "react";

const Footer = () => {
  return (
    <footer className="bg-purple-900 bg-opacity-80 text-center py-6 mt-10">
      <p>&copy; {new Date().getFullYear()} ThinkPlus. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
