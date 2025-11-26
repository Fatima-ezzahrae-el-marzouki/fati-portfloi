import React from "react";
import { motion } from "framer-motion";

export default function Projets() {
  const projets = [
    {
      title: "Store Diamonde",
      langague: ["HTML", "CSS", "JavaScript"],
      image: "d.png",
      link: "https://store-diamonde.vercel.app/",
      description: "Site e-commerce élégant avec design moderne et interface utilisateur intuitive"
    },
    {
      title: "Fictional Restaurant",
      langague: ["HTML", "BOOTSTRAP", "JavaScript"],
      image: "res.png",
      link: "https://fictional-restaurant-omega.vercel.app/",
      description: "Site vitrine pour restaurant avec réservation en ligne et menu interactif"
    },
    {
      title: "Ecommerce",
      langague: ["React.js", "TailwindCss"],
      image: "eco.png",
      link: "https://code-the-vibe.vercel.app/",
      description: "Application e-commerce complète avec panier et interface administrateur"
    },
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
    hidden: { opacity: 0, y: 30 },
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
    <section id="projects" className="min-h-screen bg-gradient-to-b from-white to-[#0A3D62]/10 px-4 sm:px-6 lg:px-8 py-16 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="absolute -top-20 -left-20 w-64 h-64 bg-[#0A3D62]/5 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="absolute -top-20 -right-20 w-72 h-72 bg-[#0A3D62]/5 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0A3D62] mb-4"
            whileHover={{ scale: 1.02 }}
          >
            Mes{" "}
            <motion.span
              className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A3D62] to-[#1A5276]"
              whileHover={{ scale: 1.05 }}
            >
              Projets
            </motion.span>
          </motion.h1>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-[#0A3D62] to-[#1A5276] rounded-full mx-auto mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <motion.p
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Découvrez une sélection de mes réalisations en développement web
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projets.map((projet, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <motion.a
                href={projet.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden border border-white/20 transform transition-all duration-500 hover:shadow-2xl"
                whileHover={{ 
                  y: -10,
                  scale: 1.02
                }}
              >
                {/* Image Container */}
                <div className="relative overflow-hidden">
                  <motion.img
                    src={projet.image}
                    alt={projet.title}
                    className="w-full h-48 sm:h-56 object-cover transform transition-transform duration-500 group-hover:scale-110"
                    whileHover={{ scale: 1.1 }}
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A3D62]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <motion.span
                      className="text-white font-semibold text-lg"
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                    >
                      Voir le projet →
                    </motion.span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <motion.h3
                    className="text-2xl font-bold text-[#0A3D62] mb-3"
                    whileHover={{ color: "#1A5276" }}
                  >
                    {projet.title}
                  </motion.h3>

                  <motion.p
                    className="text-gray-600 mb-4 leading-relaxed"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    {projet.description}
                  </motion.p>

                  {/* Technologies */}
                  <motion.div
                    className="flex flex-wrap gap-2 mb-6"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.4 }}
                  >
                    {projet.langague.map((lang, idx) => (
                      <motion.span
                        key={idx}
                        className="text-sm px-3 py-1 bg-gradient-to-r from-[#0A3D62]/10 to-[#1A5276]/10 text-[#0A3D62] rounded-full border border-[#0A3D62]/20 font-medium"
                        whileHover={{ 
                          scale: 1.05,
                          backgroundColor: "rgba(10, 61, 98, 0.15)"
                        }}
                      >
                        {lang}
                      </motion.span>
                    ))}
                  </motion.div>

                  {/* CTA Button */}
                  <motion.div
                    className="flex justify-center"
                    whileHover={{ scale: 1.05 }}
                  >
                    <motion.button
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0A3D62] to-[#1A5276] text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: "0 10px 25px -5px rgba(10, 61, 98, 0.4)"
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>Explorer</span>
                      <motion.svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        initial={{ x: 0 }}
                        whileHover={{ x: 3 }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </motion.svg>
                    </motion.button>
                  </motion.div>
                </div>
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.p
            className="text-lg text-gray-600 mb-6"
            whileHover={{ scale: 1.02 }}
          >
            Intéressé par mon travail ? N'hésitez pas à me contacter !
          </motion.p>
          <motion.a
            href="#contact"
            className="inline-flex items-center px-8 py-4 rounded-2xl border-2 border-[#0A3D62] text-[#0A3D62] text-lg font-semibold hover:bg-[#0A3D62] hover:text-white transition-all duration-300"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 25px -5px rgba(10, 61, 98, 0.2)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Discutons de votre projet</span>
            <motion.svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              initial={{ x: 0 }}
              whileHover={{ x: 3 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </motion.svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}