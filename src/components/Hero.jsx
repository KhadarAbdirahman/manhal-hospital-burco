import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section 
      className="relative min-h-[85vh] flex items-center justify-center bg-cover bg-center"
      style={{ 
       
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/manhal.jpg')` 
      }}
    >
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto text-center px-6 text-white"
      >
        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
        >
          Manhal Hospital <br/>
          <span className="text-red-500">Burco Specialist</span>
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="text-xl md:text-2xl mb-10 text-gray-200"
        >
          Daryeel tayo leh iyo adeeg hufan oo 24 saac ah.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4">
          <button className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-full font-bold text-lg shadow-2xl transition-all">
            Emergency: 716446
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;