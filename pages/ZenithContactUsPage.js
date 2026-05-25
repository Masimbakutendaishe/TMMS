'use client';

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-gray-800 overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <img
          src="/awit.jpg"
          alt="background"
          className="w-full h-full object-cover opacity-10"
        />
      </div>

      {/* GOLD + NAVY GLOWS */}
      <div className="absolute top-[-120px] left-[-120px] w-[340px] h-[340px] bg-[#D4AF37]/25 blur-[140px] opacity-60 rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[340px] h-[340px] bg-[#0B1D39]/25 blur-[160px] opacity-60 rounded-full"></div>

      {/* HERO */}
      <section className="relative z-10 text-center py-20 px-6">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-[#D4AF37] via-[#f5d77b] to-[#0B1D39] bg-clip-text text-transparent"
        >
          Contact Zenith College
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-5 text-gray-600 text-lg max-w-4xl mx-auto leading-relaxed"
        >
          Accredited QCTO and SETA training institution delivering
          corporate training, workplace optimisation, AI productivity
          training, leadership development, project management,
          SAP/HANA systems training, warehouse systems, Excel,
          electronics, electrical engineering, emotional intelligence,
          data science, and practical future-ready skills development
          programmes across industries.
        </motion.p>

      </section>

      {/* CONTACT CARDS */}
      <section className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">

        {/* EMAIL */}
        <motion.div
          whileHover={{ scale: 1.04, rotateX: 5, rotateY: 5 }}
          className="relative overflow-hidden p-8 rounded-[28px] bg-white/75 backdrop-blur-2xl border border-[#D4AF37]/20 shadow-[0_20px_60px_rgba(0,0,0,0.10)] text-center"
        >

          {/* GOLD SHEEN */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000"></div>

          <h3 className="text-2xl font-bold text-[#D4AF37] relative z-10">
            Email Us
          </h3>

          <p className="mt-4 text-gray-600 relative z-10">
            info@zenithcollege.co.za
          </p>

        </motion.div>

        {/* PHONE */}
        <motion.div
          whileHover={{ scale: 1.04, rotateX: 5, rotateY: 5 }}
          className="relative overflow-hidden p-8 rounded-[28px] bg-white/75 backdrop-blur-2xl border border-[#D4AF37]/20 shadow-[0_20px_60px_rgba(0,0,0,0.10)] text-center"
        >

          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000"></div>

          <h3 className="text-2xl font-bold text-[#0B1D39] relative z-10">
            Call Us
          </h3>

          <div className="mt-4 space-y-2 relative z-10">

            <p className="text-gray-600">
              +27 61 809 6890
            </p>

            <p className="text-gray-600">
              +27 83 571 2235
            </p>

          </div>

        </motion.div>

        {/* ACCREDITATION */}
        <motion.div
          whileHover={{ scale: 1.04, rotateX: 5, rotateY: 5 }}
          className="relative overflow-hidden p-8 rounded-[28px] bg-white/75 backdrop-blur-2xl border border-[#D4AF37]/20 shadow-[0_20px_60px_rgba(0,0,0,0.10)] text-center"
        >

          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000"></div>

          <h3 className="text-2xl font-bold text-[#D4AF37] relative z-10">
            Accreditation
          </h3>

          <p className="mt-4 text-gray-600 text-sm leading-relaxed relative z-10">
            QCTO Accredited • SETA Training Provider • Corporate Training Partner • Workplace Skills Development Institution
          </p>

        </motion.div>

      </section>

      {/* FORM */}
      <section className="relative z-10 max-w-4xl mx-auto mt-20 px-6 pb-24">

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden p-8 md:p-10 rounded-[36px] bg-white/80 backdrop-blur-2xl border border-[#D4AF37]/20 shadow-[0_25px_80px_rgba(0,0,0,0.10)] space-y-6"
        >

          {/* GOLD SHEEN */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-[1400ms]"></div>

          <h3 className="text-3xl font-bold text-center bg-gradient-to-r from-[#D4AF37] to-[#0B1D39] bg-clip-text text-transparent relative z-10">
            Send Us a Message
          </h3>

          <p className="text-center text-gray-500 relative z-10">
            Enquire about accredited programmes, corporate training,
            AI workplace solutions, leadership development, or practical
            industry skills training.
          </p>

          <input
            type="text"
            placeholder="Your Name"
            required
            className="relative z-10 w-full p-4 rounded-xl border border-gray-300 bg-white/80 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/40 transition"
          />

          <input
            type="email"
            placeholder="Your Email"
            required
            className="relative z-10 w-full p-4 rounded-xl border border-gray-300 bg-white/80 focus:outline-none focus:ring-2 focus:ring-[#0B1D39]/30 transition"
          />

          <textarea
            placeholder="Tell us about your training or skills development requirements..."
            rows="5"
            required
            className="relative z-10 w-full p-4 rounded-xl border border-gray-300 bg-white/80 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/40 transition"
          ></textarea>

          <button
            type="submit"
            className="relative z-10 w-full py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#f5d77b] to-[#0B1D39] text-white font-semibold shadow-xl hover:scale-[1.02] transition-all duration-300"
          >
            Send Enquiry
          </button>

        </motion.form>

      </section>

      {/* SUCCESS POPUP */}
      {showPopup && (

        <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-50">

          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-8 rounded-3xl shadow-2xl text-center max-w-sm mx-4"
          >

            <h4 className="text-2xl font-bold text-[#D4AF37]">
              Enquiry Sent Successfully
            </h4>

            <p className="text-gray-600 mt-3">
              Thank you for contacting Zenith College.
              Our training and support team will contact you shortly.
            </p>

          </motion.div>

        </div>

      )}

    </div>
  );
}