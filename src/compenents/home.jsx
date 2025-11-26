import React from "react";
import { motion } from "framer-motion";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-[#f8fafc] to-[#0A3D62]/8 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated Gradient Orbs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, x: -100, y: -100 }}
          animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="absolute -top-32 -left-32 w-96 h-96 bg-gradient-to-br from-[#0A3D62]/10 to-[#1A5276]/5 rounded-full blur-3xl"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.5, x: 100, y: 100 }}
          animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          transition={{ duration: 1.5, delay: 0.4 }}
          className="absolute -bottom-32 -right-32 w-96 h-96 bg-gradient-to-tr from-[#0A3D62]/8 to-[#1A5276]/10 rounded-full blur-3xl"
        />

        {/* Floating Particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-[#0A3D62]/20 rounded-full"
            initial={{
              x: Math.random() * 100,
              y: Math.random() * 100,
              scale: 0
            }}
            animate={{
              x: Math.random() * 400 - 200,
              y: Math.random() * 400 - 200,
              scale: [0, 1, 0],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: Math.random() * 8 + 4,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-[linear-gradient(#0A3D62_1px,transparent_1px),linear-gradient(90deg,#0A3D62_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
        </div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl text-center relative z-10"
      >
        {/* Profile Image */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center mb-8"
        >

        </motion.div>

        {/* Title */}
        <motion.div variants={itemVariants} className="mb-6">
          <motion.h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-[#0A3D62] mb-4"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <span className="block bg-gradient-to-r from-[#0A3D62] via-[#1A5276] to-[#0A3D62] bg-clip-text text-transparent">
              Fatima‑Ezzahrae
            </span>
            <motion.span
              className="block bg-gradient-to-l from-[#0A3D62] to-[#1A5276] bg-clip-text text-transparent mt-2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              El Marzouki
            </motion.span>
          </motion.h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div variants={itemVariants}>
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A3D62]/90 mb-8 inline-block"
            whileHover={{ 
              scale: 1.05,
              background: "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)"
            }}
          >
            <span className="bg-white/80 backdrop-blur-md rounded-2xl py-4 px-8 shadow-lg border border-white/20">
              Développeuse Web Full Stack{" "}
              <motion.span
                className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A3D62] to-[#1A5276]"
                animate={{ 
                  backgroundPosition: ["0%", "100%", "0%"]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={{ 
                  backgroundSize: "200% 100%"
                }}
              >
                MERN
              </motion.span>
            </span>
          </motion.h2>
        </motion.div>

        {/* Description */}
        <motion.div variants={itemVariants} className="mb-12">
          <motion.div
            className="max-w-3xl mx-auto bg-white/70 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/20"
            whileHover={{ 
              boxShadow: "0 20px 40px -10px rgba(10, 61, 98, 0.15)",
              y: -5
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <p className="text-lg sm:text-xl md:text-2xl text-gray-800 leading-relaxed font-medium">
              Je crée des applications web{" "}
              <motion.span
                className="font-bold text-[#0A3D62] relative"
                whileHover={{ scale: 1.1 }}
              >
                modernes
              </motion.span>
              ,{" "}
              <motion.span
                className="font-bold text-[#0A3D62] relative"
                whileHover={{ scale: 1.1 }}
              >
                performantes
              </motion.span>
              {" "}et{" "}
              <motion.span
                className="font-bold text-[#0A3D62] relative"
                whileHover={{ scale: 1.1 }}
              >
                sécurisées
              </motion.span>{" "}
              en utilisant la stack{" "}
              <span className="tech-badge group">
                <motion.span
                  whileHover={{ 
                    scale: 1.1,
                    background: "linear-gradient(135deg, #0A3D62, #1A5276)",
                    color: "white"
                  }}
                  className="inline-block font-semibold text-[#0A3D62] mx-1 px-3 py-1 bg-[#0A3D62]/10 rounded-full transition-all duration-300 cursor-pointer border border-[#0A3D62]/20"
                >
                  MongoDB
                </motion.span>
              </span>
              <span className="tech-badge group">
                <motion.span
                  whileHover={{ 
                    scale: 1.1,
                    background: "linear-gradient(135deg, #0A3D62, #1A5276)",
                    color: "white"
                  }}
                  className="inline-block font-semibold text-[#0A3D62] mx-1 px-3 py-1 bg-[#0A3D62]/10 rounded-full transition-all duration-300 cursor-pointer border border-[#0A3D62]/20"
                >
                  Express
                </motion.span>
              </span>
              <span className="tech-badge group">
                <motion.span
                  whileHover={{ 
                    scale: 1.1,
                    background: "linear-gradient(135deg, #0A3D62, #1A5276)",
                    color: "white"
                  }}
                  className="inline-block font-semibold text-[#0A3D62] mx-1 px-3 py-1 bg-[#0A3D62]/10 rounded-full transition-all duration-300 cursor-pointer border border-[#0A3D62]/20"
                >
                  React
                </motion.span>
              </span>
              <span className="tech-badge group">
                <motion.span
                  whileHover={{ 
                    scale: 1.1,
                    background: "linear-gradient(135deg, #0A3D62, #1A5276)",
                    color: "white"
                  }}
                  className="inline-block font-semibold text-[#0A3D62] mx-1 px-3 py-1 bg-[#0A3D62]/10 rounded-full transition-all duration-300 cursor-pointer border border-[#0A3D62]/20"
                >
                  Node.js
                </motion.span>
              </span>
              . Mon objectif est de transformer vos idées en produits digitaux{" "}
              <motion.span
                className="font-bold text-[#0A3D62] underline decoration-wavy decoration-[#0A3D62]/30"
                whileHover={{ scale: 1.05 }}
              >
                réels et professionnels
              </motion.span>
              .
            </p>
          </motion.div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
        >
          <motion.a
            href="#projects"
            whileHover={{ 
              scale: 1.05,
              y: -5,
              boxShadow: "0 20px 40px -10px rgba(10, 61, 98, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-10 py-5 rounded-2xl bg-gradient-to-r from-[#0A3D62] to-[#1A5276] text-white text-xl font-bold shadow-2xl overflow-hidden min-w-[240px]"
          >
            <span className="relative z-10 flex items-center justify-center">
              Voir mes projets
              <motion.svg
                initial={{ x: -5, opacity: 0 }}
                whileHover={{ x: 5, opacity: 1 }}
                className="w-6 h-6 ml-3 transition-all duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </motion.svg>
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#1A5276] to-[#0A3D62] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ 
              scale: 1.05,
              y: -5,
              boxShadow: "0 20px 40px -10px rgba(10, 61, 98, 0.2)"
            }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-10 py-5 rounded-2xl border-2 border-[#0A3D62] text-[#0A3D62] text-xl font-bold bg-white/80 backdrop-blur-sm hover:bg-[#0A3D62] hover:text-white transition-all duration-300 min-w-[240px]"
          >
            <span className="relative z-10 flex items-center justify-center">
              Me contacter
              <motion.svg
                initial={{ x: -5, opacity: 0 }}
                whileHover={{ x: 5, opacity: 1 }}
                className="w-6 h-6 ml-3 transition-all duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </motion.svg>
            </span>
          </motion.a>
        </motion.div>


      </motion.div>
    </section>
  );
}