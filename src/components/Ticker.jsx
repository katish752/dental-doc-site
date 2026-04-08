import React from 'react';
import { motion } from 'framer-motion';

const Ticker = () => {
  const items = [
    "Trusted by 4000+ Happy Patients",
    "Free Initial Consultation for All New Patients",
    "Emergency Care Available 24/7",
    "Award Winning Dental Specialists",
    "Painless Treatments & Gentle Care",
    "Advanced Digital Dentistry Tools"
  ];

  return (
    <div className="bg-secondary py-4 overflow-hidden flex whitespace-nowrap">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ 
          repeat: Infinity, 
          duration: 30, 
          ease: "linear" 
        }}
        className="flex space-x-12 items-center"
      >
        {/* Repeat items to ensure seamless loop */}
        {[...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center space-x-4">
            <span className="text-white font-bold text-lg uppercase tracking-wider">{text}</span>
            <span className="w-2 h-2 rounded-full bg-accent/60" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Ticker;
