import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const contacts = [
    {
      type: "Email",
      value: "elmarzoukifati6@gmail.com",
      link: "mailto:elmarzoukifati6@gmail.com",
      icon: "✉️",
      color: "from-blue-500 to-cyan-500"
    },
    {
      type: "Téléphone",
      value: "+212 704-809-339",
      link: "tel:+212704809339",
      icon: "📱",
      color: "from-green-500 to-emerald-500"
    },
    {
      type: "LinkedIn",
      value: "Fatima Ezzahrae",
      link: "https://www.linkedin.com/in/fatima-ezzahrae-el-marzouki-12a784375/",
      icon: "💼",
      color: "from-blue-600 to-blue-800"
    },
    {
      type: "Localisation",
      value: "Casablanca, Maroc",
      link: "#",
      icon: "📍",
      color: "from-orange-500 to-red-500"
    },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/fatima-ezzahrae-el-marzouki-12a784375/",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )
    },
    {
      name: "GitHub",
      url: "https://github.com/Fatima-ezzahrae-el-marzouki",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      )
    },
    {
      name: "Email",
      url: "mailto:elmarzoukifati6@gmail.com",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
        </svg>
      )
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <footer className="bg-gradient-to-br from-[#0A3D62] to-[#1A5276] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(30deg,#000_12%,transparent_12.5%,transparent_87%,#000_87.5%,#000)] bg-[size:20px_20px]" />
      </div>

      {/* Animated Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 6 + 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-12"
        >
          {/* About Section */}
          <motion.div
            variants={itemVariants}
            className="space-y-6"
          >
            <motion.h2
              className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300"
              whileHover={{ scale: 1.02 }}
            >
              Fatima Ezzahrae
            </motion.h2>
            
            <motion.p
              className="text-gray-200 leading-relaxed text-lg"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              Développeuse Web Full Stack passionnée par la création d'applications 
              modernes et performantes. Je transforme vos idées en solutions digitales 
              élégantes et fonctionnelles.
            </motion.p>

            {/* Availability Badge */}
            <motion.div
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
            >
              <motion.div
                className="w-2 h-2 bg-green-400 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-sm font-medium text-white">Disponible pour de nouveaux projets</span>
            </motion.div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            variants={itemVariants}
            className="space-y-6"
          >
            <motion.h3
              className="text-xl font-bold text-white"
              whileHover={{ scale: 1.02 }}
            >
              Contact
            </motion.h3>
            
            <div className="space-y-4">
              {contacts.map((contact, index) => (
                <motion.a
                  key={contact.type}
                  href={contact.link}
                  target={contact.type === "LinkedIn" ? "_blank" : "_self"}
                  rel={contact.type === "LinkedIn" ? "noopener noreferrer" : ""}
                  className="flex items-center space-x-4 p-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
                  variants={itemVariants}
                  whileHover={{ 
                    x: 10,
                    scale: 1.02
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-r ${contact.color} flex items-center justify-center text-white text-sm group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {contact.icon}
                  </motion.div>
                  <div className="flex-1">
                    <p className="font-semibold text-white text-sm">{contact.type}</p>
                    <p className="text-gray-200 text-sm">{contact.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Social & Copyright */}
          <motion.div
            variants={itemVariants}
            className="space-y-8"
          >
            {/* Social Links */}
            <div className="space-y-4">
              <motion.h3
                className="text-xl font-bold text-white"
                whileHover={{ scale: 1.02 }}
              >
                Réseaux sociaux
              </motion.h3>
              
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white border border-white/20 hover:bg-white/20 hover:border-white/30 transition-all duration-300"
                    whileHover={{ 
                      scale: 1.1,
                      y: -5
                    }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <motion.div
              className="space-y-4"
              variants={itemVariants}
            >
              <h3 className="text-xl font-bold text-white">Navigation</h3>
              <div className="flex flex-wrap gap-4">
                {["Accueil", "À propos", "Projets", "Contact"].map((item) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase().replace(' ', '')}`}
                    className="text-gray-200 hover:text-white transition-colors duration-300 text-sm font-medium"
                    whileHover={{ scale: 1.05, x: 5 }}
                  >
                    {item}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Copyright */}
            <motion.div
              className="pt-8 border-t border-white/20"
              variants={itemVariants}
            >
              <motion.p
                className="text-gray-300 text-center lg:text-left text-sm"
                whileHover={{ scale: 1.02 }}
              >
                © {currentYear} Fatima Ezzahrae El Marzouki. 
                <span className="block lg:inline lg:ml-1">Tous droits réservés.</span>
              </motion.p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Wave */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </div>
    </footer>
  );
}