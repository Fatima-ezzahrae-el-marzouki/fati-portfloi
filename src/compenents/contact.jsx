import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici vous pouvez ajouter la logique d'envoi du formulaire
    console.log("Formulaire envoyé:", formData);
    // Réinitialiser le formulaire
    setFormData({ name: "", email: "", message: "" });
  };

  const contactMethods = [
    {
      icon: "✉️",
      label: "Email",
      value: "elmarzoukifati6@gmail.com",
      link: "mailto:elmarzoukifati6@gmail.com",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: "📱",
      label: "Téléphone",
      value: "+212 7 04 80 93 39",
      link: "tel:+212704809339",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: "💼",
      label: "LinkedIn",
      value: "fatima-ezzahrae-el-marzouki",
      link: "https://www.linkedin.com/in/fatima-ezzahrae-el-marzouki",
      color: "from-blue-600 to-blue-800"
    },
    {
      icon: "⚡",
      label: "GitHub",
      value: "Fatima-ezzahrae-el-marzouki",
      link: "https://github.com/Fatima-ezzahrae-el-marzouki/",
      color: "from-gray-700 to-gray-900"
    }
  ];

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
        ease: "easeOut"
      }
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-br from-white via-[#f8fafc] to-[#0A3D62]/15 relative overflow-hidden"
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
        
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#0A3D62]/20 rounded-full"
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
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

      <div className="max-w-7xl w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 xl:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* CONTACT FORM SECTION */}
          <motion.div
            variants={itemVariants}
            className="order-2 xl:order-1"
          >
            <motion.div
              className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20"
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.h2
                className="text-4xl sm:text-5xl font-black text-[#0A3D62] mb-2"
                whileHover={{ scale: 1.02 }}
              >
                Discutons de{" "}
                <motion.span
                  className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A3D62] to-[#1A5276]"
                  whileHover={{ scale: 1.05 }}
                >
                  votre projet
                </motion.span>
              </motion.h2>
              
              <motion.div
                className="w-20 h-1 bg-gradient-to-r from-[#0A3D62] to-[#1A5276] rounded-full mb-8"
                initial={{ width: 0 }}
                whileInView={{ width: 80 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />

              <form onSubmit={handleSubmit} className="space-y-6">
                {[
                  { name: "name", label: "Nom complet", type: "text" },
                  { name: "email", label: "Adresse email", type: "email" },
                  { name: "message", label: "Message", type: "textarea" }
                ].map((field, index) => (
                  <motion.div
                    key={field.name}
                    variants={itemVariants}
                    className="relative"
                  >
                    <label className="block text-sm font-semibold text-[#0A3D62] mb-2">
                      {field.label}
                    </label>
                    {field.type === "textarea" ? (
                      <motion.textarea
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        required
                        rows="5"
                        className="w-full px-4 py-3 bg-white/50 border border-[#0A3D62]/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#0A3D62]/50 focus:border-transparent transition-all duration-300 resize-none"
                        whileFocus={{ scale: 1.02 }}
                        placeholder={`Votre ${field.label.toLowerCase()}...`}
                      />
                    ) : (
                      <motion.input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/50 border border-[#0A3D62]/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#0A3D62]/50 focus:border-transparent transition-all duration-300"
                        whileFocus={{ scale: 1.02 }}
                        placeholder={`Votre ${field.label.toLowerCase()}...`}
                      />
                    )}
                  </motion.div>
                ))}

                <motion.button
                  type="submit"
                  className="w-full py-4 px-6 bg-gradient-to-r from-[#0A3D62] to-[#1A5276] text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 15px 30px -5px rgba(10, 61, 98, 0.4)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Envoyer le message</span>
                  <motion.svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    initial={{ x: 0 }}
                    whileHover={{ x: 3 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </motion.svg>
                </motion.button>
              </form>
            </motion.div>
          </motion.div>

          {/* CONTACT INFO SECTION */}
          <motion.div
            variants={containerVariants}
            className="space-y-8 order-1 xl:order-2"
          >
            {/* Header */}
            <motion.div variants={itemVariants}>
              <motion.h3
                className="text-3xl sm:text-4xl font-black text-[#0A3D62] mb-4"
                whileHover={{ scale: 1.02 }}
              >
                Restons en{" "}
                <motion.span
                  className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A3D62] to-[#1A5276]"
                  whileHover={{ scale: 1.05 }}
                >
                  contact
                </motion.span>
              </motion.h3>
              <motion.p
                className="text-lg text-gray-600 leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Je suis disponible pour des projets freelance, des collaborations ou des opportunités d'emploi. N'hésitez pas à me contacter !
              </motion.p>
            </motion.div>

            {/* Contact Methods */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {contactMethods.map((method, index) => (
                <motion.a
                  key={method.label}
                  href={method.link}
                  target={method.link.startsWith('http') ? "_blank" : "_self"}
                  rel={method.link.startsWith('http') ? "noopener noreferrer" : ""}
                  className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 group"
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05,
                    y: -5
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="flex items-center space-x-4">
                    <motion.div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-r ${method.color} flex items-center justify-center text-white text-lg group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      {method.icon}
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-[#0A3D62] text-sm">
                        {method.label}
                      </h4>
                      <p className="text-gray-600 text-sm truncate">
                        {method.value}
                      </p>
                    </div>
                  </div>
                </motion.a>
              ))}
            </motion.div>

            {/* Availability Status */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-[#0A3D62]/10 to-[#1A5276]/5 rounded-2xl p-6 border border-[#0A3D62]/10"
            >
              <div className="flex items-center space-x-3">
                <motion.div
                  className="w-3 h-3 bg-green-500 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <div>
                  <h4 className="font-bold text-[#0A3D62]">Disponible dès maintenant</h4>
                  <p className="text-gray-600 text-sm">Réponse sous 24 heures</p>
                </div>
              </div>
            </motion.div>

            {/* Call to Action */}
            <motion.div
              variants={itemVariants}
              className="text-center"
            >
              <motion.p
                className="text-gray-600 mb-4"
                whileHover={{ scale: 1.02 }}
              >
                Prêt à donner vie à votre projet ?
              </motion.p>
              <motion.a
                href="mailto:elmarzoukifati6@gmail.com"
                className="inline-flex items-center px-6 py-3 border-2 border-[#0A3D62] text-[#0A3D62] font-semibold rounded-2xl hover:bg-[#0A3D62] hover:text-white transition-all duration-300"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 10px 25px -5px rgba(10, 61, 98, 0.2)"
                }}
              >
                Commençons maintenant
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}