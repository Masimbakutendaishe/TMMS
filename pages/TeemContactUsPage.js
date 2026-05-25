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
    <div className="relative min-h-screen bg-[#f4f7fb] text-gray-800 overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <img
          src="/awit.jpg"
          alt="background"
          className="w-full h-full object-cover opacity-10"
        />
      </div>

      {/* SILVER + NAVY GLOW */}
      <div className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] bg-slate-300 blur-[120px] opacity-40 rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[320px] h-[320px] bg-[#0B1D39] blur-[140px] opacity-20 rounded-full"></div>

      {/* HERO */}
      <section className="relative text-center py-20 px-6">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-slate-400 via-slate-600 to-[#0B1D39] bg-clip-text text-transparent"
        >
          Contact TEEMSHE
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-5 text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed"
        >
          Connect with TEEMSHE for intelligent technology solutions including
          mobile app development, web systems, AI solutions, systems integration,
          CCTV surveillance systems, solar energy solutions, consultancy, and
          digital transformation services.
        </motion.p>

      </section>

      {/* CONTACT CARDS */}
      <section className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">

        {/* EMAIL */}
        <motion.div
          whileHover={{ scale: 1.04, rotateX: 5, rotateY: 5 }}
          className="relative overflow-hidden p-8 rounded-[28px] bg-white/70 backdrop-blur-2xl border border-slate-200 shadow-[0_20px_60px_rgba(0,0,0,0.08)] text-center"
        >

          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-200/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000"></div>

          <h3 className="text-2xl font-bold text-slate-700 relative z-10">
            Email Us
          </h3>

          <p className="mt-4 text-gray-600 relative z-10">
            info@teemshe.co.za
          </p>

        </motion.div>

        {/* PHONE */}
        <motion.div
          whileHover={{ scale: 1.04, rotateX: 5, rotateY: 5 }}
          className="relative overflow-hidden p-8 rounded-[28px] bg-white/70 backdrop-blur-2xl border border-slate-200 shadow-[0_20px_60px_rgba(0,0,0,0.08)] text-center"
        >

          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-200/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000"></div>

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

        {/* SERVICES */}
        <motion.div
          whileHover={{ scale: 1.04, rotateX: 5, rotateY: 5 }}
          className="relative overflow-hidden p-8 rounded-[28px] bg-white/70 backdrop-blur-2xl border border-slate-200 shadow-[0_20px_60px_rgba(0,0,0,0.08)] text-center"
        >

          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-200/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000"></div>

          <h3 className="text-2xl font-bold text-slate-700 relative z-10">
            Our Solutions
          </h3>

          <p className="mt-4 text-gray-600 text-sm leading-relaxed relative z-10">
            AI Solutions • Mobile Apps • Web Development • CCTV Systems •
            Solar Energy • Systems Development • Consultancy
          </p>

        </motion.div>

      </section>

      {/* CONTACT FORM */}
      <section className="relative z-10 max-w-4xl mx-auto mt-20 px-6 pb-24">

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden p-8 md:p-10 rounded-[36px] bg-white/75 backdrop-blur-2xl border border-slate-200 shadow-[0_25px_80px_rgba(0,0,0,0.10)] space-y-6"
        >

          {/* SILVER SHEEN */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-200/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-[1400ms]"></div>

          <h3 className="text-3xl font-bold text-center bg-gradient-to-r from-slate-500 to-[#0B1D39] bg-clip-text text-transparent relative z-10">
            Send Us a Message
          </h3>

          <p className="text-center text-gray-500 relative z-10">
            Let us discuss your next technology or digital transformation project.
          </p>

          <input
            type="text"
            placeholder="Your Name"
            required
            className="relative z-10 w-full p-4 rounded-xl border border-slate-300 bg-white/70 focus:outline-none focus:ring-2 focus:ring-slate-400 transition"
          />

          <input
            type="email"
            placeholder="Your Email"
            required
            className="relative z-10 w-full p-4 rounded-xl border border-slate-300 bg-white/70 focus:outline-none focus:ring-2 focus:ring-[#0B1D39]/30 transition"
          />

          <textarea
            placeholder="Tell us about your project or solution requirements..."
            rows="5"
            required
            className="relative z-10 w-full p-4 rounded-xl border border-slate-300 bg-white/70 focus:outline-none focus:ring-2 focus:ring-slate-400 transition"
          ></textarea>

          <button
            type="submit"
            className="relative z-10 w-full py-4 rounded-xl bg-gradient-to-r from-slate-500 via-slate-600 to-[#0B1D39] text-white font-semibold shadow-xl hover:scale-[1.02] transition-all duration-300"
          >
            Send Message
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

            <h4 className="text-2xl font-bold text-slate-700">
              Message Sent
            </h4>

            <p className="text-gray-600 mt-3">
              Thank you for contacting TEEMSHE. Our team will get back to you shortly.
            </p>

          </motion.div>

        </div>

      )}

    </div>
  );
}