import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Accueil", href: "#home" },
    { name: "À propos", href: "#about" },
    { name: "Projets", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const menuVariants = {
    closed: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    closed: { 
      x: -30, 
      opacity: 0 
    },
    open: { 
      x: 0, 
      opacity: 1 
    }
  };

  const hoverVariants = {
    hover: {
      scale: 1.05,
      y: -2,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    },
    tap: {
      scale: 0.95
    }
  };

  return (
    <>
      <motion.nav 
        className={`w-full fixed top-0 left-0 z-50 backdrop-blur-xl border-b transition-all duration-300 ${
          isScrolled 
            ? "bg-white/95 shadow-2xl border-white/20" 
            : "bg-white/80 shadow-lg border-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
          {/* Logo avec animation améliorée */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ 
              duration: 0.6, 
              ease: "easeOut",
              delay: 0.1
            }}
            className="flex items-center space-x-3"
          >
            <motion.div
              whileHover={{ 
                scale: 1.1,
                rotate: [0, -5, 5, 0],
                transition: { duration: 0.5 }
              }}
              whileTap={{ scale: 0.9 }}
              className="relative"
            >
              <img 
                className="h-12 w-12 drop-shadow-lg rounded-lg" 
                src="logo.png" 
                alt="Logo Fatima Ezzahrae" 
              />
              <motion.div 
                className="absolute inset-0 border-2 border-[#0A3D62]/20 rounded-lg"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
            <motion.span 
              className="text-xl font-black bg-gradient-to-r from-[#0A3D62] to-[#1A5276] bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              Fatima Ezzahrae
            </motion.span>
          </motion.div>

          {/* Links desktop avec animations améliorées */}
          <ul className="hidden md:flex items-center space-x-1">
            {navItems.map((link, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.5, 
                  delay: 0.2 + index * 0.1 
                }}
                variants={hoverVariants}
                whileHover="hover"
                whileTap="tap"
                className="relative group"
              >
                <a 
                  href={link.href}
                  className="px-5 py-3 text-[#0A3D62] hover:text-[#07445F] transition-colors duration-300 font-semibold text-lg relative overflow-hidden rounded-xl"
                >
                  <span className="relative z-10">{link.name}</span>
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-[#0A3D62]/5 to-[#1A5276]/5 rounded-xl"
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ 
                      scale: 1,
                      opacity: 1,
                      transition: { duration: 0.3 }
                    }}
                  />
                </a>
                <motion.span 
                  className="absolute left-1/2 bottom-2 w-0 h-0.5 bg-gradient-to-r from-[#0A3D62] to-[#1A5276] rounded-full"
                  initial={{ x: "-50%" }}
                  whileHover={{ 
                    width: "60%",
                    transition: { duration: 0.3, ease: "easeOut" }
                  }}
                />
              </motion.li>
            ))}
          </ul>

          {/* Bouton CTA Desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="hidden md:block"
          >
            <motion.a
              href="#contact"
              variants={hoverVariants}
              whileHover="hover"
              whileTap="tap"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0A3D62] to-[#1A5276] text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2"
            >
              <span>Me contacter</span>
              <motion.svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                initial={{ x: 0 }}
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </motion.svg>
            </motion.a>
          </motion.div>

          {/* Mobile Menu Button amélioré */}
          <motion.div 
            className="md:hidden"
            variants={hoverVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-3 rounded-xl bg-gradient-to-r from-[#0A3D62] to-[#1A5276] text-white shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.3 }}
                className="w-6 h-6 flex items-center justify-center"
              >
                {!isMenuOpen ? (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-lg font-bold"
                  >
                    ☰
                  </motion.span>
                ) : (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-lg font-bold"
                  >
                    ✕
                  </motion.span>
                )}
              </motion.div>
            </button>
          </motion.div>
        </div>

        {/* Menu Mobile avec animations améliorées */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="md:hidden absolute top-full left-0 w-full bg-white/98 backdrop-blur-2xl shadow-2xl border-t border-white/20"
            >
              <div className="px-4 py-6">
                {navItems.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.href}
                    variants={itemVariants}
                    initial="closed"
                    animate="open"
                    exit="closed"
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ 
                      x: 10,
                      backgroundColor: "rgba(10, 61, 98, 0.08)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-4 px-6 text-lg font-semibold text-[#0A3D62] border-b border-gray-100 last:border-b-0 rounded-xl transition-all duration-300 flex items-center space-x-3"
                  >
                    <motion.div
                      className="w-2 h-2 bg-gradient-to-r from-[#0A3D62] to-[#1A5276] rounded-full"
                      whileHover={{ scale: 1.5 }}
                    />
                    <span>{link.name}</span>
                  </motion.a>
                ))}
                
                {/* Bouton CTA Mobile */}
                <motion.div
                  variants={itemVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  transition={{ delay: navItems.length * 0.1 }}
                  className="pt-4 px-4"
                >
                  <motion.a
                    href="#contact"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#0A3D62] to-[#1A5276] text-white font-semibold text-center shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Me contacter</span>
                    <motion.svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      animate={{ x: [0, 3, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </motion.svg>
                  </motion.a>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Espace pour le contenu fixe */}
      <div className="h-20"></div>
    </>
  );
}