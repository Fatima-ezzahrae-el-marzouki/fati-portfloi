import React from "react";
import { motion } from "framer-motion";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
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
        ease: "easeOut"
      }
    }
  };

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-br from-white via-[#f8fafc] to-[#0A3D62]/10 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="absolute top-1/4 -left-20 w-64 h-64 bg-[#0A3D62]/5 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="absolute bottom-1/4 -right-20 w-72 h-72 bg-[#0A3D62]/5 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 xl:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* IMAGE SECTION */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center order-2 xl:order-1"
          >
            <div className="relative">
              {/* Main Image Container */}
              <motion.div
                className="relative z-10 w-80 h-80 sm:w-96 sm:h-96 rounded-3xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img
                  src="/fati.jpg"
                  alt="Fatima Ezzahrae El Marzouki"
                  className="w-full h-full object-cover"
                />
                
                {/* Image Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A3D62]/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </motion.div>

              {/* Decorative Elements */}
              <motion.div
                className="absolute -top-4 -left-4 w-full h-full border-2 border-[#0A3D62]/20 rounded-3xl"
                initial={{ opacity: 0, x: -20, y: -20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              />
              
              <motion.div
                className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#0A3D62]/10 rounded-3xl"
                initial={{ opacity: 0, x: 20, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              />

              {/* Floating Badges */}
              <motion.div
                className="absolute -top-6 -right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20"
                variants={skillVariants}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#0A3D62]">MERN</div>
                  <div className="text-sm text-gray-600">Stack</div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20"
                variants={skillVariants}
                whileHover={{ scale: 1.1, rotate: -5 }}
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#0A3D62]">Full</div>
                  <div className="text-sm text-gray-600">Stack</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* TEXT SECTION */}
          <motion.div
            variants={containerVariants}
            className="space-y-8 order-1 xl:order-2"
          >
            {/* Section Header */}
            <motion.div variants={itemVariants}>
              <motion.h2
                className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0A3D62] mb-4"
                whileInView={{ opacity: 1, x: 0 }}
              >
                À propos de{" "}
                <motion.span
                  className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A3D62] to-[#1A5276]"
                  whileHover={{ scale: 1.05 }}
                >
                  moi
                </motion.span>
              </motion.h2>
              
              <div className="w-20 h-1 bg-gradient-to-r from-[#0A3D62] to-[#1A5276] rounded-full" />
            </motion.div>

            {/* Introduction */}
            <motion.div
              variants={itemVariants}
              className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 shadow-xl border border-white/20"
              whileHover={{ y: -5, boxShadow: "0 20px 40px -10px rgba(10, 61, 98, 0.15)" }}
            >
              <p className="text-lg sm:text-xl text-gray-800 leading-relaxed">
                Je suis <span className="font-bold text-[#0A3D62]">Fatima Ezzahrae El Marzouki</span>, une développeuse web Full Stack passionnée par la création de solutions <span className="font-semibold text-[#0A3D62]">modernes, élégantes et performantes</span>. J'aime concevoir des interfaces claires et intuitives qui offrent une expérience utilisateur exceptionnelle.
              </p>
            </motion.div>

            {/* Education */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-[#0A3D62]/5 to-[#1A5276]/10 rounded-3xl p-6 border border-[#0A3D62]/10"
            >
              <h3 className="text-2xl font-bold text-[#0A3D62] mb-4 flex items-center">
                <motion.span
                  className="w-8 h-8 bg-[#0A3D62] rounded-full flex items-center justify-center text-white mr-3 text-sm"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  🎓
                </motion.span>
                Formation & Diplômes
              </h3>
              
              <div className="space-y-4">
                <motion.div
                  className="flex items-start space-x-3"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <div className="w-2 h-2 bg-[#0A3D62] rounded-full mt-3 flex-shrink-0" />
                  <p className="text-lg text-gray-700">
                    <span className="font-semibold text-[#0A3D62]">Diplôme d'études secondaires</span> - Formation générale
                  </p>
                </motion.div>
                
                <motion.div
                  className="flex items-start space-x-3"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 400, delay: 0.1 }}
                >
                  <div className="w-2 h-2 bg-[#0A3D62] rounded-full mt-3 flex-shrink-0" />
                  <p className="text-lg text-gray-700">
                    <span className="font-semibold text-[#0A3D62]">Certificat Full Stack Web Developer</span> - 
                    <span className="text-[#0A3D62] font-medium"> Gomycode</span>
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Skills Grid */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold text-[#0A3D62] mb-6">Technologies Maîtrisées</h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[
                  "React", "Node.js", "MongoDB", 
                  "Express", "JavaScript", "TypeScript",
                  "HTML5", "CSS3", "Tailwind CSS",
                  "Git", "REST API", "Next.js"
                ].map((skill, index) => (
                  <motion.div
                    key={skill}
                    className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20 text-center"
                    variants={skillVariants}
                    whileHover={{ 
                      scale: 1.05, 
                      y: -5,
                      boxShadow: "0 10px 25px -5px rgba(10, 61, 98, 0.2)",
                      backgroundColor: "rgba(10, 61, 98, 0.05)"
                    }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <span className="font-semibold text-[#0A3D62] text-lg">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>


          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}